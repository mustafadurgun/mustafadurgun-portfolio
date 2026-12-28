# Mustafa Durgun — Technical SEO, GEO & AI-Native Growth Portfolio

Production **Next.js App Router + Tailwind CSS** portfolio featuring:

- **100% SSR Raw-HTML Architecture:** Zero client-side text hiding so both Googlebot and non-JS AI search crawlers (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) retrieve full copy, headings, tables, and JSON-LD directly from initial HTTP responses.
- **3 SEAR Case Studies:** Documenting real bottlenecks, rejected alternatives, failures, and anchored metrics across `Dr. Well Barcelona` ($200K+ 13-account Meta Ads portfolio, -21.3% CPA), `Karavan Yapi` (`karavanyapi.com`), and the live GEO Auditor engine.
- **1-Click Live AI Crawler & 2 MB HTML Limit Auditor (`/tools/geo-auditor`):** Deterministic server-side URL auditor (`POST /api/audit`) with SSRF protection, uncompressed 2 MB Googlebot cap meter, non-JS heading/SPA detection, JSON-LD extractor, RFC 9309 11-bot `robots.txt` matrix, and 1-click Markdown teardown export.

## Local Development & Verification

```bash
npm install
npm test        # Runs automated Node unit tests for RFC 9309, 2 MB cap, SSRF & JSON-LD parsing
npm run build   # Builds production static/SSR bundle
npm run dev     # Starts local server at http://localhost:3000
```

## Deployment (Vercel)

1. Push this directory to GitHub.
2. Import the repository in [Vercel](https://vercel.com/) (free Hobby plan).
3. Optional environment variables:
   - `NEXT_PUBLIC_SITE_URL` — your canonical custom domain (e.g. `https://mustafadurgun.dev`)
   - `NEXT_PUBLIC_GA_ID` — your Google Analytics 4 Measurement ID (e.g. `G-XXXXXXXXXX`)
