from datetime import datetime, timezone
from typing import Literal
from urllib.parse import urlparse

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, HttpUrl

app = FastAPI(title="StockUPnews API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class NewsItem(BaseModel):
    id: str
    headline: str
    summary: str | None = None
    source: str
    source_type: Literal["official", "government", "publisher", "exchange", "regulator"]
    category: str
    published_at: datetime
    fetched_at: datetime
    original_url: HttpUrl


class Source(BaseModel):
    code: str
    name: str
    source_type: str
    feed_url: HttpUrl
    enabled: bool = True
    poll_interval_minutes: int = Field(default=30, ge=5, le=1440)
    last_success_at: datetime | None = None
    health: Literal["healthy", "paused", "unconfigured"] = "unconfigured"


now = datetime(2026, 12, 11, 7, 14, tzinfo=timezone.utc)
NEWS = [
    NewsItem(id="nse-1", headline="NSE and BSE market holiday calendar update", summary="Official exchange notice for the upcoming trading calendar.", source="National Stock Exchange", source_type="exchange", category="Markets", published_at=now, fetched_at=now, original_url="https://www.nseindia.com/companies-listing/corporate-filings-announcements"),
    NewsItem(id="sebi-1", headline="SEBI publishes a regulatory circular", summary="The regulator has published a new circular in its official disclosure archive.", source="SEBI", source_type="regulator", category="Regulations", published_at=now, fetched_at=now, original_url="https://www.sebi.gov.in/sebirss.xml"),
    NewsItem(id="rbi-1", headline="RBI press release archive refreshed", summary="Official RBI press releases are available in the central bank's publication archive.", source="Reserve Bank of India", source_type="regulator", category="Monetary Policy", published_at=now, fetched_at=now, original_url="https://rbi.org.in/pressreleases_rss.xml"),
    NewsItem(id="pib-1", headline="PIB issues an economic and government release", summary="Government economic information published through the Press Information Bureau.", source="Press Information Bureau", source_type="government", category="Economy", published_at=now, fetched_at=now, original_url="https://www.pib.gov.in/RssMain.aspx"),
    NewsItem(id="bse-1", headline="BSE corporate announcements archive", summary="BSE corporate disclosures remain available through the official announcements page.", source="Bombay Stock Exchange", source_type="exchange", category="Corporate", published_at=now, fetched_at=now, original_url="https://www.bseindia.com/corporates/ann.html"),
]

SOURCES = [
    Source(code="NSE", name="National Stock Exchange", source_type="exchange", feed_url="https://www.nseindia.com/static/rss-feed", enabled=True, health="unconfigured"),
    Source(code="SEBI", name="Securities and Exchange Board of India", source_type="regulator", feed_url="https://www.sebi.gov.in/sebirss.xml", enabled=True, health="healthy", last_success_at=now),
    Source(code="RBI", name="Reserve Bank of India", source_type="regulator", feed_url="https://rbi.org.in/pressreleases_rss.xml", enabled=True, health="healthy", last_success_at=now),
    Source(code="PIB", name="Press Information Bureau", source_type="government", feed_url="https://www.pib.gov.in/RssMain.aspx", enabled=True, health="healthy", last_success_at=now),
    Source(code="BSE", name="Bombay Stock Exchange", source_type="exchange", feed_url="https://www.bseindia.com/corporates/ann.html", enabled=False, health="unconfigured"),
]


def public_host(url: str) -> bool:
    host = (urlparse(url).hostname or "").lower()
    return bool(host) and not host in {"localhost", "127.0.0.1", "::1"} and not host.startswith(("10.", "192.168.", "172."))


@app.get("/api/v1/health")
def health():
    return {"status": "ok", "global_refresh_minutes": 30, "mode": "seed", "database": "not_connected"}


@app.get("/api/v1/news")
def list_news(query: str = "", category: str = "", source: str = "", page: int = Query(default=1, ge=1)):
    items = NEWS
    if category:
        items = [item for item in items if item.category.lower() == category.lower()]
    if source:
        items = [item for item in items if item.source.lower() == source.lower()]
    if query:
        needle = query.lower()
        items = [item for item in items if needle in f"{item.headline} {item.summary or ''}".lower()]
    return {"items": items, "page": page, "page_size": 20, "total": len(items)}


@app.get("/api/v1/news/{item_id}")
def news_detail(item_id: str):
    item = next((item for item in NEWS if item.id == item_id), None)
    if not item:
        raise HTTPException(status_code=404, detail="News item not found")
    return item


@app.get("/api/v1/sources")
def list_sources():
    return SOURCES


@app.patch("/api/v1/admin/sources/{code}")
def update_source(code: str, payload: dict):
    source = next((item for item in SOURCES if item.code == code), None)
    if not source:
        raise HTTPException(status_code=404, detail="Source not found")
    return source.model_copy(update=payload)


@app.post("/api/v1/admin/sources/validate")
def validate_source(payload: dict):
    url = payload.get("feed_url", "")
    if not public_host(url):
        raise HTTPException(status_code=422, detail="Only public HTTP(S) feed URLs are allowed")
    return {"valid": True, "message": "Public URL format accepted; endpoint terms must be verified"}


@app.get("/api/v1/auth/session")
def auth_session():
    return {"authenticated": False, "user": None}
