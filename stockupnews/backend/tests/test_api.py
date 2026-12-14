from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json()["global_refresh_minutes"] == 30


def test_news_filter_and_detail():
    response = client.get("/api/v1/news", params={"category": "markets"})
    assert response.status_code == 200
    assert response.json()["total"] == 1
    assert client.get("/api/v1/news/nse-1").status_code == 200


def test_private_feed_url_rejected():
    response = client.post("/api/v1/admin/sources/validate", json={"feed_url": "http://localhost/feed"})
    assert response.status_code == 422
