# Source and Ingestion Policy

- Store only source metadata and permitted feed-provided summaries.
- Link users to the original publisher or official source.
- Do not scrape paywalled, login-protected or bot-protected pages.
- Validate every feed URL against HTTP(S) and public-host policy.
- Mark unsupported or unavailable source endpoints as disabled.
- Reprocessing one feed must not create duplicate stories.
- One source failure must not stop ingestion of other sources.
