// Backfills SEO fields on blog posts. Fills ONLY empty fields; never overwrites.
//   metaTitle        <- blogTitle, only when it already fits 60 chars (else listed for manual edit)
//   metaDescription  <- blogExcerpt, trimmed to <=160 chars at a sentence/word boundary
//   lastUpdated      <- the post's _updatedAt
//   editorialStatus  <- "published"
//
// Usage (dataset defaults to dev; production needs --dataset production AND --apply):
//   node scripts/backfill-blog-seo.mjs                          dry run on dev
//   node scripts/backfill-blog-seo.mjs --apply                  write to dev
//   node scripts/backfill-blog-seo.mjs --dataset production     dry run on production
//   node scripts/backfill-blog-seo.mjs --dataset production --apply   (needs owner approval)
// Reads SANITY_API_TOKEN from the environment. A diff report is written to ~/taylor-backups/.
import { createClient } from '@sanity/client'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const args = process.argv.slice(2)
const APPLY = args.includes('--apply')
const dsIdx = args.indexOf('--dataset')
const DATASET = dsIdx >= 0 ? args[dsIdx + 1] : 'dev'
const token = process.env.SANITY_API_TOKEN
if (!token) { console.error('SANITY_API_TOKEN is required'); process.exit(1) }

const client = createClient({ projectId: 'bsg3746e', dataset: DATASET, apiVersion: '2024-01-01', useCdn: false, token })

function trimDescription(text, max = 160) {
  const clean = String(text).replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return { value: clean, trimmed: false }
  const window = clean.slice(0, max)
  const sentence = Math.max(window.lastIndexOf('. '), window.lastIndexOf('! '), window.lastIndexOf('? '))
  if (sentence >= 80) return { value: window.slice(0, sentence + 1), trimmed: true }
  const word = window.lastIndexOf(' ')
  return { value: window.slice(0, word).replace(/[,;:\-–—]+$/, '') + '...', trimmed: true }
}

const posts = await client.fetch(
  `*[_type == "blogs" && !(_id in path("drafts.**"))]{_id, _updatedAt, blogTitle, blogExcerpt, metaTitle, metaDescription, lastUpdated, editorialStatus, "slug": slug.current}`
)

const changes = []
const manual = []
for (const p of posts) {
  const set = {}
  if (!p.metaTitle && p.blogTitle) {
    if (p.blogTitle.length <= 60) set.metaTitle = p.blogTitle
    else manual.push({ slug: p.slug, issue: `title is ${p.blogTitle.length} chars, write a metaTitle <=60`, title: p.blogTitle })
  }
  if (p.metaTitle && p.metaTitle.length > 60) manual.push({ slug: p.slug, issue: `existing metaTitle is ${p.metaTitle.length} chars` })
  if (!p.metaDescription && p.blogExcerpt) {
    const { value, trimmed } = trimDescription(p.blogExcerpt)
    set.metaDescription = value
    if (trimmed) manual.push({ slug: p.slug, issue: 'metaDescription auto-trimmed from excerpt, review wording', value })
  } else if (!p.metaDescription) {
    manual.push({ slug: p.slug, issue: 'no metaDescription and no excerpt to build one from' })
  }
  if (p.metaDescription && p.metaDescription.length > 160) manual.push({ slug: p.slug, issue: `existing metaDescription is ${p.metaDescription.length} chars` })
  if (!p.lastUpdated) set.lastUpdated = p._updatedAt
  if (!p.editorialStatus) set.editorialStatus = 'published'
  if (Object.keys(set).length) changes.push({ _id: p._id, slug: p.slug, set })
}

const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 16)
const out = path.join(os.homedir(), 'taylor-backups', `backfill-${DATASET}-${APPLY ? 'applied' : 'dryrun'}-${stamp}.json`)
fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, JSON.stringify({ dataset: DATASET, applied: APPLY, posts: posts.length, changes, manual }, null, 2))

console.log(`dataset=${DATASET} mode=${APPLY ? 'APPLY' : 'DRY RUN'} posts=${posts.length} postsToChange=${changes.length} needManualReview=${manual.length}`)
const fieldCount = {}
for (const c of changes) for (const k of Object.keys(c.set)) fieldCount[k] = (fieldCount[k] || 0) + 1
console.log('fields to set:', fieldCount)
console.log('report:', out)

if (APPLY) {
  for (const c of changes) await client.patch(c._id).set(c.set).commit()
  console.log(`patched ${changes.length} posts`)
}
