# StockUPnews

Responsive Indian stock-market news MVP for the product blueprint in `StockUPnews_Claude_Code_Blueprint.md`.

## Run locally

Requirements: Node.js 20.19+ or 22.12+, Python 3.12+, Docker optional.

### Frontend

```powershell
cd stockupnews
npm install
npm run dev
```

Open `http://localhost:5174`.

### API (live official RSS feeds)

```powershell
cd stockupnews/backend
python -m venv .venv
\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Open `http://localhost:8000/docs`.

The dashboard calls the FastAPI service, which fetches the enabled official feeds from SEBI and RBI. Data is cached in memory for 30 minutes to respect upstream feed availability; **Refresh** forces an upstream fetch. Each item retains the original source URL, feed publication date and fetch time. News detail shows a source-provided excerpt capped at 600 characters, preserving paragraph and table separators where present; it does not republish the full article.

PIB's referenced RSS endpoint returned HTTP 403 during validation, and NSE/BSE did not have a verified RSS endpoint in the blueprint. Those sources are therefore marked disabled rather than represented with fabricated stories or scraped content.

### Docker Compose

```powershell
cd stockupnews
docker compose up --build
```

## Verification

```powershell
npm test
npm run build
cd backend
python -m pytest tests
```

## MVP boundaries

- Stories are retrieved from real official RSS feeds by the backend; there is no static story fallback.
- API feed results are cached in process for 30 minutes. This is not yet a durable PostgreSQL-backed ingestion worker.
- Official and publisher stories retain source attribution and original links. No full articles are republished.
- Google sign-in is represented as a protected UX shell; real OIDC credentials must be configured server-side.

See `docs/architecture.md`, `docs/source-policy.md`, `docs/google-oauth-setup.md` and `docs/implementation-checklist.md`.
