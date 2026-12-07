// Applies drafted SEO fields (from a drafts JSON) to blog posts. Fills ONLY empty fields; never overwrites.
// Usage: node scripts/apply-blog-drafts.mjs <drafts.json> [--dataset dev|production] [--scope meta|all] [--apply]
//   --scope meta : primaryKeyword, secondaryKeywords, searchIntent, targetLocation, metaTitle (invisible metadata)
//   --scope all  : meta + directAnswer, keyTakeaways, faqs, ctaHeading, ctaText (visible content, review first)
// Dry run by default; dataset defaults to dev. Undo file written to ~/taylor-backups/ on --apply.
import { createClient } from '@sanity/client'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import crypto from 'node:crypto'

const args = process.argv.slice(2)
const file = args[0]
const APPLY = args.includes('--apply')
const di = args.indexOf('--dataset')
const DATASET = di >= 0 ? args[di + 1] : 'dev'
const si = args.indexOf('--scope')
const SCOPE = si >= 0 ? args[si + 1] : 'meta'
const token = process.env.SANITY_API_TOKEN
if (!file || !token) { console.error('usage: node scripts/apply-blog-drafts.mjs drafts.json  (SANITY_API_TOKEN required)'); process.exit(1) }

const drafts = JSON.parse(fs.readFileSync(file, 'utf8'))
const client = createClient({ projectId: 'bsg3746e', dataset: DATASET, apiVersion: '2024-01-01', useCdn: false, token })
const key = () => crypto.randomBytes(6).toString('hex')
const clean = (s) => String(s || '').replace(/^\s*\d+[.)]\s*/, '').replace(/\s+/g, ' ').trim()

const META = ['primaryKeyword', 'secondaryKeywords', 'searchIntent', 'targetLocation', 'metaTitle']
const VISIBLE = ['directAnswer', 'keyTakeaways', 'faqs', 'ctaHeading', 'ctaText']
const fields = SCOPE === 'all' ? [...META, ...VISIBLE] : META
const isEmpty = (v) => v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)

const docs = await client.fetch(`*[_type=="blogs" && _id in $ids]{_id, ${[...META, ...VISIBLE].join(',')}}`, { ids: Object.keys(drafts) })
const undo = []
let patches = 0
for (const doc of docs) {
  const d = drafts[doc._id]
  const set = {}
  for (const f of fields) {
    if (!isEmpty(doc[f]) || isEmpty(d[f])) continue
    let v = d[f]
    if (f === 'metaTitle') { v = clean(v); if (v.length > 60) continue }
    else if (f === 'faqs') v = v.map((x) => ({ _type: 'faqItem', _key: key(), question: clean(x.question), answer: clean(x.answer) }))
    else if (Array.isArray(v)) v = v.map(clean)
    else v = clean(v)
    set[f] = v
  }
  if (!Object.keys(set).length) continue
  patches++
  console.log(`${doc._id.slice(0, 8)} <- ${Object.keys(set).join(', ')}`)
  if (APPLY) {
    undo.push({ _id: doc._id, unset: Object.keys(set) })
    await client.patch(doc._id).set(set).commit()
  }
}
console.log(`${DATASET} scope=${SCOPE}: ${patches} of ${docs.length} posts ${APPLY ? 'patched' : 'would change (dry run)'}`)
if (APPLY) {
  const out = path.join(os.homedir(), 'taylor-backups', `blog-drafts-undo-${DATASET}-${Date.now()}.json`)
  fs.writeFileSync(out, JSON.stringify(undo, null, 1))
  console.log('undo file:', out)
}
