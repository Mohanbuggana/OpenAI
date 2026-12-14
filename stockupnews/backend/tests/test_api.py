from datetime import datetime, timezone

from fastapi.testclient import TestClient

from app import main
from app.main import NewsItem, SourceDefinition, SourceStatus, app

client = TestClient(app)

RSS_FIXTURE = b"""<?xml version="1.0"?>
<rss version="2.0"><channel><item>
  <title>Latest SEBI circular</title>
  <description>&lt;p&gt;An &lt;b&gt;official&lt;/b&gt; regulatory update with permitted feed metadata.&lt;/p&gt;</description>
  <link>https://www.sebi.gov.in/example.html</link>
  <author>SEBI</author>
  <category>Orders</category>
  <pubDate>Mon, 14 Dec 2026 10:00:00 +0530</pubDate>
</item></channel></rss>"""


def test_feed_parser_extracts_source_metadata_without_full_article():
    source = SourceDefinition(
        code="SEBI",
        name="SEBI",
        source_type="regulator",
        category="Regulations",
        feed_url="https://www.sebi.gov.in/sebirss.xml",
    )
    items = main._parse_feed(source, RSS_FIXTURE, datetime.now(timezone.utc))
    assert len(items) == 1
    assert items[0].headline == "Latest SEBI circular"
    assert items[0].summary == "An official regulatory update with permitted feed metadata."
    assert items[0].author == "SEBI"
    assert items[0].feed_categories == ["Orders"]
    assert items[0].published_at == datetime(2026, 12, 14, 4, 30, tzinfo=timezone.utc)
    assert str(items[0].original_url) == "https://www.sebi.gov.in/example.html"


def test_feed_parser_rejects_xml_entity_declarations():
    source = SourceDefinition(
        code="SEBI",
        name="SEBI",
        source_type="regulator",
        category="Regulations",
        feed_url="https://www.sebi.gov.in/sebirss.xml",
    )
    try:
        main._parse_feed(source, b"<!DOCTYPE rss [<!ENTITY x 'unsafe'>]><rss/>", datetime.now(timezone.utc))
    except ValueError as error:
        assert "prohibited XML declaration" in str(error)
    else:
        raise AssertionError("XML entity declaration should be rejected")


def test_feed_details_keep_readable_paragraph_and_table_separators():
    excerpt = main._clean_excerpt(
        "<p>Official release details.</p><table><tr><th>Security</th><th>Amount</th></tr>"
        "<tr><td>6.53% GS 2031</td><td>19,000 crore</td></tr></table>",
        600,
    )
    assert excerpt is not None
    assert "Official release details." in excerpt
    assert "Security | Amount" in excerpt
    assert "6.53% GS 2031 | 19,000 crore" in excerpt
    assert "\n" in excerpt


def test_feed_detail_excerpt_is_bounded():
    excerpt = main._clean_excerpt("<p>" + ("market details " * 100) + "</p>", 600)
    assert excerpt is not None
    assert len(excerpt) <= 600
    assert excerpt.endswith("…")


def test_live_news_endpoint_returns_fetched_feed_items(monkeypatch):
    async def fake_fetch_source(client, source):
        if source.code != "SEBI":
            return [], SourceStatus(**source.model_dump(), health="disabled")
        timestamp = datetime(2026, 12, 14, 4, 30, tzinfo=timezone.utc)
        item = NewsItem(
            id="from-api",
            headline="Fetched from official feed",
            summary="Publisher-provided short description",
            source=source.name,
            source_type=source.source_type,
            category=source.category,
            published_at=timestamp,
            fetched_at=timestamp,
            original_url="https://www.sebi.gov.in/example.html",
        )
        return [item], SourceStatus(
            **source.model_dump(),
            health="healthy",
            last_success_at=timestamp,
            items_count=1,
        )

    monkeypatch.setattr(main, "fetch_source", fake_fetch_source)
    main._cache_expires_at = None
    main._cached_items = []
    main._cached_sources = []

    response = client.get("/api/v1/news?refresh=true")
    assert response.status_code == 200
    body = response.json()
    assert body["total"] == 1
    assert body["items"][0]["id"] == "from-api"
    assert body["items"][0]["original_url"] == "https://www.sebi.gov.in/example.html"
    detail = client.get("/api/v1/news/from-api")
    assert detail.status_code == 200
    assert detail.json()["headline"] == "Fetched from official feed"


def test_feed_request_failure_is_exposed_as_source_health(monkeypatch):
    async def fake_fetch_source(client, source):
        return [], SourceStatus(
            **source.model_dump(),
            health="error",
            error="upstream temporarily unavailable",
        )

    monkeypatch.setattr(main, "fetch_source", fake_fetch_source)
    main._cache_expires_at = None
    main._cached_items = []
    main._cached_sources = []

    response = client.get("/api/v1/news?refresh=true")
    assert response.status_code == 200
    assert response.json()["items"] == []
    assert response.json()["source_errors"][0]["error"] == "upstream temporarily unavailable"


def test_cached_response_reuses_feed_result_until_expiry(monkeypatch):
    calls = 0

    async def fake_fetch_source(client, source):
        nonlocal calls
        calls += 1
        return [], SourceStatus(**source.model_dump(), health="healthy", items_count=0)

    monkeypatch.setattr(main, "fetch_source", fake_fetch_source)
    main._cache_expires_at = None
    main._cached_items = []
    main._cached_sources = []

    client.get("/api/v1/news?refresh=true")
    first_call_count = calls
    client.get("/api/v1/news")
    assert first_call_count == len(main.SOURCES)
    assert calls == first_call_count
