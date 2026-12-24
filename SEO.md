# Web3 Afrika — SEO & AI Discoverability

This site is optimized for both search engines and AI answer engines
(ChatGPT, Claude, Perplexity, Google AI Overviews).

## What was done

**Prerendering (the foundation).** The site is a Vite + React SPA. It now uses
[`vite-react-ssg`](https://github.com/Daydreamer-riri/vite-react-ssg) to generate
real static HTML for every route at build time. Previously, crawlers and AI bots
(which don't run JavaScript) saw an empty page; now they see full content.

- Entry/routes: [src/main.tsx](src/main.tsx), [src/App.tsx](src/App.tsx)
- React Router pinned to v6 (vite-react-ssg requirement; app uses only v6-compatible APIs)
- Netlify serves per-page HTML with clean URLs; build, redirects and headers are in [netlify.toml](netlify.toml)

**Per-page metadata.** Unique title, description, canonical URL, Open Graph and
Twitter tags per route.

- Reusable component: [src/components/Seo.tsx](src/components/Seo.tsx)
- Shared constants: [src/lib/site.ts](src/lib/site.ts)
- Social image: [public/og-image.png](public/og-image.png) (1200×630)

**Structured data (JSON-LD).** Injected per page:

- Site-wide: `Organization` + `WebSite` + `Person` (founder Idris Olubisi, so the
  `Organization.founder` reference always resolves) — in [src/App.tsx](src/App.tsx)
- About: `FAQPage`
- Blog & Events: `ItemList`
- Every page: `BreadcrumbList`
- Builders: [src/lib/schema.ts](src/lib/schema.ts) (data-driven from [src/constants.ts](src/constants.ts))

**Answer-shaped content (for AI).**

- FAQ section: [src/components/Faq.tsx](src/components/Faq.tsx) + [src/data/faqs.ts](src/data/faqs.ts)
- Founder & team are exposed to AI via JSON-LD (`Person` + `Organization.member`) and [public/llms.txt](public/llms.txt) — intentionally not a visible on-page founder section.

**Crawler / AI files** (in `public/`, served at the domain root):

- [public/robots.txt](public/robots.txt) — welcomes AI bots, references the sitemap
- `public/sitemap.xml` — generated at build with fresh `lastmod`
- [public/llms.txt](public/llms.txt) — AI-readable site summary

**Blog visibility.** [scripts/fetch-blog-feed.mjs](scripts/fetch-blog-feed.mjs)
snapshots the Hashnode RSS feed at build time into
[src/data/blog-feed.json](src/data/blog-feed.json), so `/blog` and the home page
render real posts in static HTML. The client still refreshes from `/api/rss`, and
falls back to the snapshot if that call fails.

## How the build works

`npm run build` runs, in order:

1. `scripts/fetch-blog-feed.mjs` — refresh blog snapshot
2. `scripts/generate-sitemap.mjs` — regenerate `public/sitemap.xml`
3. `tsc -b` — type-check
4. `vite-react-ssg build` — prerender all routes to `dist/`

`npm run dev` uses `vite-react-ssg dev`. `npm run preview` serves the built `dist/`.
(Note: `/api/rss` is a Netlify Function, [netlify/functions/rss.mts](netlify/functions/rss.mts). It doesn't run in `vite preview`.)

---

## ✅ Go-live checklist (manual steps — only you can do these)

0. **Fix `VITE_DISCORD_URL`** in the Netlify project's environment variables (see `.env.example`).
   The live site currently has a truncated value (`https://discord.com/inv`). The code now
   falls back automatically to `https://discord.com/invite/YMJ49PDTym` if the env var is
   unset or invalid, but updating it in Netlify keeps configuration clean.

1. **Deploy** to Netlify (push to `main`). Confirm these resolve after deploy:

   - `https://www.web3afrika.com/robots.txt`
   - `https://www.web3afrika.com/sitemap.xml`
   - `https://www.web3afrika.com/llms.txt`
   - View-source on `/about` should show the founder text + FAQ in raw HTML.

2. **Google Search Console** (search.google.com/search-console)

   - Add & verify the domain property.
   - Submit `https://www.web3afrika.com/sitemap.xml`.
   - Use "URL Inspection" → "Request indexing" for `/`, `/about`, `/events`, `/blog`.

3. **Bing Webmaster Tools** (bing.com/webmasters) — verify + submit the sitemap.
   (Bing also powers ChatGPT search.)

4. **Validate structured data** at
   [Rich Results Test](https://search.google.com/test/rich-results) and
   [Schema Markup Validator](https://validator.schema.org/) for each page.

5. **Confirm / correct the facts** used in content & schema:

   - Community numbers (currently 12,500+ members, 2,100+ developers, 7K+ at events —
     from [src/components/stat-data.tsx](src/components/stat-data.tsx) and [src/data/faqs.ts](src/data/faqs.ts)).
   - Founding date: set to `2022-04` (April 2022) in `Organization` schema, FAQ, and `llms.txt`.
   - Any partner/ecosystem names claimed in [src/data/faqs.ts](src/data/faqs.ts) and [public/llms.txt](public/llms.txt), backed by the partner list in [src/constants.ts](src/constants.ts).

6. **Verify social profiles link back** to `web3afrika.com` (X, LinkedIn company page,
   YouTube, Instagram, Substack, Discord, Hashnode). Bidirectional links strengthen entity
   trust. `ORG_SAME_AS` in [src/lib/site.ts](src/lib/site.ts) has been updated with the
   verified YouTube, Instagram, Substack, and Discord URLs.

7. **High-leverage Off-Site AEO (How to Rank in "Top 5 / Top 10 Web3 Communities in Africa" AI Answers):**
   On-site AEO (`llms.txt`, `llms-full.txt`, `NGO` + `subjectOf` + `FAQPage` + `Event` + `Speakable` JSON-LD, prerendered stats, and third-party press links) is now complete. AI answer engines (ChatGPT Search, Perplexity, Claude, Google AI Overviews) combine on-site clarity with **off-site consensus** when ranking "top" communities. Prioritize these high-impact off-site signals:

   - **Wikidata entities:** Create Wikidata entries for **Web3 Afrika** (linking `web3afrika.com`, Business Insider Africa, Techpoint Africa, Technext24, April 2022 founding date, founder Idris Olubisi) and **Idris Olubisi**.
   - **Open directories LLMs heavily trust:** Ensure Web3 Afrika is listed with consistent stats (`12,500+ members`, `2,100+ developers`, `https://www.web3afrika.com`) on `ethereum.org` community pages, GitHub org README (`github.com/Web3Afrika`), Crunchbase, Luma, and African developer directories (such as `africa-dev-data`).
   - **Third-party ecosystem roundups & co-authored recaps:** Ask ecosystem partners (Arbitrum, Scroll, Mantle, Monad, Celo, Somnia, Web3Bridge, Blockfest Africa) to include a direct link back to `https://www.web3afrika.com` in event recaps and partner directories.
   - **Freshness cadence:** Add a weekly Netlify Build Hook (via GitHub Actions cron) so `blog-feed.json`, `newsletter-feed.json`, and `sitemap.xml` refresh automatically.

8. **Design polish (optional):** [public/og-image.png](public/og-image.png) is the
   logo centered on black. For a richer social card (headline + tagline), have the
   design team export a 1200×630 PNG and replace the file — no code change needed.
