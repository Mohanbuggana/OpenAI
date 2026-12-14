# StockUPnews Coding Rules

- Follow `docs/architecture.md` and the attached product blueprint.
- Keep source-first attribution and original links. Never copy or fabricate full articles.
- Store timestamps in UTC and render in Asia/Kolkata.
- The default source refresh interval is 30 minutes; source overrides and schedules belong in configuration/database.
- Use FastAPI for REST and React/TypeScript for the UI.
- Keep route handlers thin and isolate data access behind repositories/services.
- Admin actions require server-side role checks.
- Never place OAuth secrets or tokens in frontend code or logs.
- Use migrations for PostgreSQL schema changes.
- Add focused tests for ingestion, deduplication, API authorization and UI filtering.
