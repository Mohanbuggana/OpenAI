# AIVideoMarketing

A responsive React, TypeScript and Vite website for an AI-powered video and digital marketing studio. The site includes home, demo library, services, six dedicated communications/brand/technology service pages, agents, AI Studio, portfolio, about and contact experiences.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```powershell
cd AIVideoMarketing
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Verify

```powershell
npm test
npm run build
```

## Demo assets and honest previews

The demo gallery and Studio preview use MDN's CC0 sample flower footage at `https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4`. The gallery calls out that thumbnails are illustrative creative boards and that displayed lengths are concept targets; all portfolio entries are fictional concepts. Home-page testimonials are clearly marked as illustrative, not real client endorsements. Studio generation is explicitly in **DEMO MODE** and only plays this sample clip after its progress animation. No video is represented as generated, no third-party AI provider is called, and downloading is unavailable for the sample.

## Backend integration

Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` to your own API origin. The contact form posts to `POST /enquiries`; video generation has a typed adapter for `POST /videos/generations`. Both are intended to call a secure backend. Keep provider credentials and generation APIs server-side; never put secrets in Vite environment variables. Without an API URL, enquiry and Studio interactions remain explicitly local/demo-only.

The browser-only enquiry demo stores its latest submission in local storage and clearly states that it was not delivered. The Studio can save a draft locally.

## Structure

```text
src/
  app/                 Router and app composition
  components/          Shared layout and video UI
  core/                Environment configuration
  data/                Centralized sample content and service catalogues
  features/            Marketing pages, service details, studio and contact
  hooks/               Shared page metadata
  services/            API and video-generation adapters
  test/                Focused content integrity tests
```

## Notes

- Styling uses a small set of reusable layout and UI components with Tailwind CSS available through the Vite plugin; the custom design system lives in `src/styles.css`.
- The shared visual palette uses warm charcoal, cream, terracotta, honey and sage accents throughout the site.
- A fixed chat widget offers quick navigation and a clearly labeled local demo conversation; it does not claim to send messages to the team.
- Images are loaded from Unsplash and require an internet connection.
- No database, authentication or real video-generation credentials are included.
