# StockUPnews Architecture

## Repository decision

The existing repository contains an unrelated AI video marketing application with uncommitted changes. StockUPnews is therefore isolated in `stockupnews/` so useful existing work remains untouched.

## MVP shape

The MVP uses a modular monolith:

- React + TypeScript + Vite frontend
- FastAPI backend
- PostgreSQL for durable application data
- Redis/Celery-ready configuration for scheduled workers

The API retrieves live SEBI and RBI RSS/Atom feeds on request, normalizes feed metadata, and caches results in process for 30 minutes. Refresh bypasses the cache. Feed failures are isolated and returned as per-source status. PostgreSQL persistence, a background scheduler and Google OIDC remain future work.

## Data boundaries

- News metadata is stored separately from source content.
- Original URLs are never rewritten or copied to a publisher-paywall bypass.
- API timestamps are UTC.
- IST display is handled at the UI/API formatting boundary.
- External feed URLs must be HTTP(S), validated and protected against private/internal network targets.

## Security boundaries

Protected user actions require an authenticated user ID. Admin routes require `admin` role. Google OAuth credentials stay in server-side environment variables. No user-specific data is stored in local storage.

## Next implementation phases

1. Persist source configuration, feed items and sync history using SQLAlchemy/Alembic.
2. Add conditional HTTP requests and a Celery beat schedule with Redis locks.
3. Add Google OIDC and secure server-managed sessions.
4. Add PostgreSQL full-text search and complete E2E coverage.
