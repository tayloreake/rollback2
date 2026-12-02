# Taylor Movers SEO overhaul: testing report and findings (2 Dec 2026)

Branch `seo-gallery-blog-overhaul`. Local production build (`next build` + `next start`), not yet the Vercel preview.

## Passed
- `next build`: 0 errors. 9 service pages, 16 location pages, gallery category pages generate.
- HTTP 200: `/`, `/gallery`, `/gallery/office-moves`, `/services/packing-services`, `/movers`, `/movers/karen`, `/blog`, `/robots.txt`, `/sitemap.xml`, `/image-sitemap.xml`, `/llms.txt`.
- Bot UAs (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, GPTBot, CCBot) get 200 on `/movers/karen`.
- robots.txt names Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, GPTBot, CCBot, Google-Extended; lists sitemap, server-sitemap and image-sitemap.
- `/movers/karen` JSON-LD: WebPage, Service, FAQPage, BreadcrumbList, MovingCompany (with legalName). One H1. Canonical correct.
- Sitemap: 58 URLs, 57 with lastmod (git-derived, not build time). Image sitemap: 50 images with title and caption.
- Template pages render 4 real Sanity photos each, with alt, width/height, lazy loading.

## Lighthouse (mobile, local, throttled; indicative only)
- /movers/karen: Perf 48, A11y 96, SEO 100. LCP 5.8 s, CLS 0.065, TBT 3.6 s.
- /services/packing-services: Perf 48, A11y 96, SEO 100. LCP 6.2 s, CLS 0, TBT 3.2 s.
- /gallery: Perf 46, A11y 94, SEO 100. LCP 7.5 s, TBT 4.9 s.
- Drivers: 267 kB shared JS (framework chunk, 2716 chunk 112 kB unused), GTM and Google Ads tag (~1.7 s script time). Site-wide, not specific to the new pages.
- Best-practices 54 is a localhost artifact (no HTTPS, console errors). Re-run on the Vercel preview.
- Recommended next: defer GTM/Ads until consent and first interaction, split the 2716 chunk, check what `_app.js` loads on every page.

## Not verified (needs access or a live preview)
- Rich Results Test (needs the public URL).
- Quote form to Zoho lead end to end (would create a real lead; run on preview with a clearly labelled test lead).
- Quote modal on iOS Safari and Android Chrome at 360, 390, 430 px.
- Bing Webmaster Tools: no `msvalidate.01` meta or DNS TXT found. Add and verify.
- Search Console: Google site-verification TXT records exist in DNS (several); confirm which property is active and submit `sitemap.xml`.
- GA4: `whatsapp_click`, `phone_click` and `generate_lead` events exist in code. AI-referrer channel grouping (chatgpt.com, perplexity.ai, copilot.microsoft.com) is a GA4 admin setting, not in code. Zoho lead-source field: check the mapping.

## Content findings
- Gallery alt text: 46 of 50 existed, but heavily duplicated (17 office photos shared one sentence). 48 per-photo drafts written from the photos, applied to the `dev` dataset only. Review CSV: `~/taylor-backups/gallery-alt-proposals-2026-12-02.csv`. Two flagged CHECK (indexes 31, 33). Production not touched.
- Captions: 6 of 50 photos have one.
- IAM listing (MobilityEx) shows "Validation Underway / Reviewed". Say "member of IAM", never "IAM validated". Membership expires 31 Dec 2026; renew. Listing says established 2011; owner confirmed 2008.
- Listing contact email is sales@taylorea.com; site schema uses info@taylorea.com. Align.
- 16 location pages need Mugambi's confirmation of service coverage before launch.

## Ongoing
- Re-run the sitemap and image sitemap after any gallery change (`npx next-sitemap` runs in `postbuild`).
- Maintain llms.txt when services or areas change.
- Renew IAM membership before 31 Dec 2026.
