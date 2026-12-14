# Google OAuth 2.0 Setup

StockUPnews must use a server-side OIDC authorization-code flow. Do not implement OAuth manually in browser code.

1. Create or select a Google Cloud project.
2. Configure the OAuth consent screen and application branding.
3. Create an OAuth 2.0 Web application client.
4. Add exact authorized redirect URIs for local, staging and production.
5. Use `openid`, `email` and `profile` scopes only.
6. Store `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` and `SESSION_SECRET` server-side.
7. Configure separate clients for local, staging and production.
8. Verify `sub`, issuer, audience, signature, expiry and state/nonce.
9. Create a user only after verified Google authentication; link accounts only through an explicit, secure process.
10. Before production, complete any Google verification required for the selected OAuth configuration.

Recommended callback:

`http://localhost:8000/api/v1/auth/google/callback`

Never expose `GOOGLE_CLIENT_SECRET` through `NEXT_PUBLIC_`, Vite, logs or browser storage.
