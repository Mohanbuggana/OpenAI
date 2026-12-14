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

### API

```powershell
cd stockupnews/backend
python -m venv .venv
\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Open `http://localhost:8000/docs`.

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

- The current frontend uses explicitly labeled seed/preview news metadata. It does not claim a live fetch or invent upstream events.
- The API is a seed-backed contract and health mode; production PostgreSQL, migrations and real ingestion remain the next implementation phase.
- Official and publisher stories retain source attribution and original links. No full articles are republished.
- Google sign-in is represented as a protected UX shell; real OIDC credentials must be configured server-side.

See `docs/architecture.md`, `docs/source-policy.md`, `docs/google-oauth-setup.md` and `docs/implementation-checklist.md`.
