# StockUPnews Architecture

## Repository decision

The existing repository contains an unrelated AI video marketing application with uncommitted changes. StockUPnews is therefore isolated in `stockupnews/` so useful existing work remains untouched.

## MVP shape

The MVP uses a modular monolith:

- React + TypeScript + Vite frontend
- FastAPI backend
- PostgreSQL for durable application data
- Redis/Celery-ready configuration for scheduled workers
- Seed-backed APIs for the local demo, with SQLAlchemy migration path documented

This checkpoint implements the complete responsive product shell and safe, typed API contracts. Production feed ingestion and Google OIDC integration are wired behind explicit configuration rather than simulated as live data.

## Data boundaries

- News metadata is stored separately from source content.
- Original URLs are never rewritten or copied to a publisher-paywall bypass.
- All persisted timestamps are UTC.
- IST display is handled at the UI/API formatting boundary.
- External feed URLs must be HTTP(S), validated and protected against private/internal network targets.

## Security boundaries

Protected user actions require an authenticated user ID. Admin routes require `admin` role. Google OAuth credentials stay in server-side environment variables. No user-specific data is stored in local storage.

## Next implementation phases

1. Replace seed responses with SQLAlchemy repositories and Alembic migrations.
2. Add RSS/Atom ingestion, conditional HTTP requests and source run history.
3. Add Celery beat scheduling and Redis locks.
4. Add Google OIDC and secure server-managed sessions.
5. Add PostgreSQL full-text search and complete E2E coverage.
