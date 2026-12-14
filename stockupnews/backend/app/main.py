import asyncio
import hashlib
import html
import re
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
from typing import Literal
from urllib.parse import urlparse
from xml.etree import ElementTree

import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, HttpUrl

app = FastAPI(title="StockUPnews API", version="0.2.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

REQUEST_TIMEOUT_SECONDS = 12
MAX_FEED_BYTES = 1_000_000
MAX_ITEMS_PER_SOURCE = 50
SUMMARY_MAX_LENGTH = 240
DETAIL_EXCERPT_MAX_LENGTH = 600
CACHE_SECONDS = 30 * 60


class NewsItem(BaseModel):
    id: str
    headline: str
    summary: str | None = None
    feed_details: str | None = None
    source: str
    source_type: Literal["official", "government", "publisher", "exchange", "regulator"]
    category: str
    author: str | None = None
    feed_categories: list[str] = Field(default_factory=list)
    published_at: datetime | None = None
    fetched_at: datetime
    original_url: HttpUrl


class SourceDefinition(BaseModel):
    code: str
    name: str
    source_type: Literal["exchange", "regulator", "government", "publisher"]
    category: str
    feed_url: HttpUrl | None = None
    enabled: bool = True
    poll_interval_minutes: int = 30


class SourceStatus(SourceDefinition):
    health: Literal["healthy", "error", "disabled"]
    last_success_at: datetime | None = None
    error: str | None = None
    items_count: int = 0


SOURCES = [
    SourceDefinition(
        code="SEBI",
        name="Securities and Exchange Board of India",
        source_type="regulator",
        category="Regulations",
        feed_url="https://www.sebi.gov.in/sebirss.xml",
    ),
    SourceDefinition(
        code="RBI-PRESS",
        name="Reserve Bank of India — Press Releases",
        source_type="regulator",
        category="Economy",
        feed_url="https://rbi.org.in/pressreleases_rss.xml",
    ),
    SourceDefinition(
        code="RBI-NOTIFICATIONS",
        name="Reserve Bank of India — Notifications",
        source_type="regulator",
        category="Regulations",
        feed_url="https://rbi.org.in/notifications_rss.xml",
    ),
    SourceDefinition(
        code="PIB",
        name="Press Information Bureau",
        source_type="government",
        category="Economy",
        feed_url="https://www.pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3&reg=3",
        enabled=False,
    ),
    SourceDefinition(
        code="NSE",
        name="National Stock Exchange",
        source_type="exchange",
        category="Markets",
        enabled=False,
    ),
    SourceDefinition(
        code="BSE",
        name="Bombay Stock Exchange",
        source_type="exchange",
        category="Corporate",
        enabled=False,
    ),
]

_cached_items: list[NewsItem] = []
_cached_sources: list[SourceStatus] = []
_cache_expires_at: float | None = None


class _TextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []
        self.hidden_depth = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag in {"script", "style"}:
            self.hidden_depth += 1
        elif tag in {"td", "th"} and self.parts:
            self.parts.append(" | ")
        elif tag in {"p", "br", "div", "li", "tr", "h1", "h2", "h3"} and self.parts:
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        if tag in {"script", "style"} and self.hidden_depth:
            self.hidden_depth -= 1
        elif tag in {"p", "div", "li", "tr", "h1", "h2", "h3"} and self.parts:
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        if not self.hidden_depth:
            self.parts.append(data)


def _local_name(tag: str) -> str:
    return tag.rsplit("}", 1)[-1].lower()


def _child_text(element: ElementTree.Element, *names: str) -> str:
    names_lower = {name.lower() for name in names}
    for child in element:
        if _local_name(child.tag) in names_lower:
            return "".join(child.itertext()).strip()
    return ""


def _clean_excerpt(value: str, max_length: int) -> str | None:
    parser = _TextExtractor()
    parser.feed(value)
    raw_text = html.unescape("".join(parser.parts))
    lines = [
        re.sub(r"[ \t]+", " ", line).strip(" |")
        for line in raw_text.splitlines()
    ]
    text = "\n".join(line for line in lines if line)
    if not text:
        return None
    if len(text) > max_length:
        shortened = text[:max_length]
        boundary = max(shortened.rfind(" "), shortened.rfind("\n"))
        return shortened[:boundary].rstrip(" |.,;:") + "…"
    return text


def _parse_date(value: str) -> datetime | None:
    if not value:
        return None
    try:
        result = parsedate_to_datetime(value)
    except (TypeError, ValueError, OverflowError):
        result = None
    if result is None:
        for date_format in ("%d %b, %Y %z", "%d %b, %Y", "%Y-%m-%dT%H:%M:%S%z"):
            try:
                result = datetime.strptime(value, date_format)
                break
            except ValueError:
                continue
    if result is None:
        try:
            result = datetime.fromisoformat(value.replace("Z", "+00:00"))
        except ValueError:
            return None
    if result.tzinfo is None:
        result = result.replace(tzinfo=timezone.utc)
    return result.astimezone(timezone.utc)


def _parse_feed(source: SourceDefinition, body: bytes, fetched_at: datetime) -> list[NewsItem]:
    if re.search(br"<!DOCTYPE|<!ENTITY", body, re.IGNORECASE):
        raise ValueError("Feed contains a prohibited XML declaration")
    root = ElementTree.fromstring(body)
    entries = [
        element for element in root.iter()
        if _local_name(element.tag) in {"item", "entry"}
    ]
    parsed: list[NewsItem] = []
    for entry in entries[:MAX_ITEMS_PER_SOURCE]:
        title = _child_text(entry, "title")
        link = _child_text(entry, "link")
        if not link:
            link_element = next(
                (child for child in entry if _local_name(child.tag) == "link"),
                None,
            )
            if link_element is not None:
                link = link_element.attrib.get("href", "")
        parsed_url = urlparse(link)
        if not title or parsed_url.scheme not in {"http", "https"} or not parsed_url.netloc:
            continue
        summary_text = _child_text(entry, "description", "summary")
        if not summary_text:
            summary_text = _child_text(entry, "content")
        date_text = _child_text(entry, "pubDate", "published", "updated", "date")
        author = _child_text(entry, "author", "creator")
        feed_categories = [
            " ".join(category.itertext()).strip()
            for category in entry
            if _local_name(category.tag) == "category" and " ".join(category.itertext()).strip()
        ]
        digest = hashlib.sha256(f"{source.code}:{link}".encode("utf-8")).hexdigest()[:24]
        parsed.append(
            NewsItem(
                id=digest,
                headline=" ".join(title.split()),
                summary=_clean_excerpt(summary_text, SUMMARY_MAX_LENGTH),
                feed_details=_clean_excerpt(summary_text, DETAIL_EXCERPT_MAX_LENGTH),
                source=source.name,
                source_type=source.source_type,
                category=source.category,
                author=author or None,
                feed_categories=feed_categories,
                published_at=_parse_date(date_text),
                fetched_at=fetched_at,
                original_url=link,
            )
        )
    return parsed


async def _read_limited(response: httpx.Response) -> bytes:
    chunks: list[bytes] = []
    total = 0
    async for chunk in response.aiter_bytes():
        total += len(chunk)
        if total > MAX_FEED_BYTES:
            raise ValueError("Feed response exceeded the 1 MB size limit")
        chunks.append(chunk)
    return b"".join(chunks)


async def fetch_source(
    client: httpx.AsyncClient, source: SourceDefinition
) -> tuple[list[NewsItem], SourceStatus]:
    if not source.enabled or not source.feed_url:
        return [], SourceStatus(**source.model_dump(), health="disabled")
    fetched_at = datetime.now(timezone.utc)
    try:
        async with client.stream("GET", str(source.feed_url)) as response:
            response.raise_for_status()
            body = await _read_limited(response)
        items = _parse_feed(source, body, fetched_at)
        status = SourceStatus(
            **source.model_dump(),
            health="healthy",
            last_success_at=fetched_at,
            items_count=len(items),
        )
        return items, status
    except (httpx.HTTPError, ElementTree.ParseError, ValueError) as error:
        safe_error = str(error)[:200] or error.__class__.__name__
        return [], SourceStatus(
            **source.model_dump(),
            health="error",
            error=safe_error,
        )


async def refresh_news(force: bool = False) -> None:
    global _cached_items, _cached_sources, _cache_expires_at
    now = datetime.now(timezone.utc)
    if not force and _cache_expires_at and now.timestamp() < _cache_expires_at:
        return
    async with httpx.AsyncClient(
        timeout=REQUEST_TIMEOUT_SECONDS,
        follow_redirects=True,
        max_redirects=3,
        headers={"User-Agent": "StockUPnews/0.1 (+https://stockupnews.example; feed reader)"},
    ) as client:
        results = await asyncio.gather(
            *(fetch_source(client, source) for source in SOURCES),
            return_exceptions=True,
        )

    all_items: dict[str, NewsItem] = {}
    source_statuses: list[SourceStatus] = []
    for source, result in zip(SOURCES, results):
        if isinstance(result, BaseException):
            source_statuses.append(
                SourceStatus(
                    **source.model_dump(),
                    health="error",
                    error=str(result)[:200] or result.__class__.__name__,
                )
            )
            continue
        items, status = result
        source_statuses.append(status)
        for item in items:
            all_items.setdefault(item.id, item)

    _cached_items = sorted(
        all_items.values(),
        key=lambda item: item.published_at or item.fetched_at,
        reverse=True,
    )
    _cached_sources = source_statuses
    _cache_expires_at = now.timestamp() + CACHE_SECONDS


@app.get("/api/v1/health")
def health():
    return {
        "status": "ok",
        "global_refresh_minutes": CACHE_SECONDS // 60,
        "mode": "live-rss",
        "database": "not_configured",
    }


@app.get("/api/v1/news")
async def list_news(
    query: str = "",
    category: str = "",
    source: str = "",
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=50, ge=1, le=100),
    refresh: bool = False,
):
    await refresh_news(force=refresh)
    items = _cached_items
    if category:
        items = [item for item in items if item.category.casefold() == category.casefold()]
    if source:
        items = [item for item in items if source.casefold() in item.source.casefold()]
    if query:
        needle = query.casefold()
        items = [
            item for item in items
            if needle in f"{item.headline} {item.summary or ''} {item.source}".casefold()
        ]
    start = (page - 1) * page_size
    return {
        "items": items[start:start + page_size],
        "page": page,
        "page_size": page_size,
        "total": len(items),
        "fetched_at": max(
            (source.last_success_at for source in _cached_sources if source.last_success_at),
            default=None,
        ),
        "sources": _cached_sources,
        "source_errors": [source for source in _cached_sources if source.health == "error"],
    }


@app.get("/api/v1/news/{item_id}")
async def news_detail(item_id: str):
    await refresh_news()
    item = next((item for item in _cached_items if item.id == item_id), None)
    if not item:
        raise HTTPException(status_code=404, detail="News item not found in the enabled feeds")
    return item


@app.get("/api/v1/sources")
async def list_sources(refresh: bool = False):
    await refresh_news(force=refresh)
    return _cached_sources


@app.get("/api/v1/auth/session")
def auth_session():
    return {"authenticated": False, "user": None}
