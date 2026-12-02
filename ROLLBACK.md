# Rollback: SEO, gallery and Sanity overhaul

Branch: `seo-gallery-blog-overhaul`. Nothing here ships to production without owner approval.

## 1. Code (website)
Fastest first:
- **Vercel instant rollback.** Vercel dashboard > taylor project > Deployments > pick the last good deployment > "Promote to Production". Takes seconds, no git needed.
- **Git revert.** `git revert -m 1 <merge-commit>` if merged with a merge commit, or `git revert <sha>..<sha>` for a commit range, then push. Do not force-push master.
- Commits in this overhaul, newest first: gallery photos on landing pages, blog SEO backfill script, Sanity SEO image and blog schema, 9 service + 16 location pages, robots.txt, quote modal and fake-comments fix.

## 2. Sanity content
- Pre-change production export: `~/taylor-backups/prod-20261202-1236.ndjson` (taken 2 Dec 2026, 12:36).
- Restore into a NEW dataset first, check it, then swap:
  `sanity dataset import ~/taylor-backups/prod-20261202-1236.ndjson restore-check`
  Never import over `production` with `--replace` without a second fresh export taken first.
- Backfill script (`scripts/backfill-blog-seo.mjs`) only fills empty fields and never overwrites. Its dev-run reports are in `~/taylor-backups/backfill-dev-*.json`. To undo on a document, unset `metaTitle`, `metaDescription`, `lastUpdated`, `editorialStatus` for the ids listed in the report.
- Schema changes are additive (new optional fields, existing names kept), so old documents stay valid after a code rollback. Rolling back the Studio code just hides the new fields; data stays.

## 3. Redirects
- Slug changes are recorded in `previousSlugs` and served as 301s. Reverting the code removes the redirects; restore the old slug in Sanity first.

## 4. Sitemap and robots
- `public/robots.txt` and `public/sitemap*.xml` are in git; revert the file to restore the previous version. After rollback, resubmit the sitemap in Search Console.
