// Cleans mechanical issues in already-populated blog SEO fields: stray whitespace, FAQ numbering, utm params in source URLs.
// Usage: node scripts/clean-blog-fields.mjs [--dataset production] [--apply]   (dry run by default, dataset defaults to dev)
import { createClient } from '@sanity/client'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const args = process.argv.slice(2)
const APPLY = args.includes('--apply')
const di = args.indexOf('--dataset')
const DATASET = di >= 0 ? args[di + 1] : 'dev'
const client = createClient({ projectId: 'bsg3746e', dataset: DATASET, apiVersion: '2024-01-01', useCdn: false, token: process.env.SANITY_API_TOKEN })

const sp = (s) => (typeof s === 'string' ? s.replace(/\s+/g, ' ').trim() : s)
const unnum = (s) => (typeof s === 'string' ? s.replace(/^\s*\d+[.)]\s*/, '') : s)
const stripUtm = (u) => {
  if (typeof u !== 'string') return u
  try {
    const url = new URL(u)
    for (const k of [...url.searchParams.keys()]) if (/^utm_/i.test(k)) url.searchParams.delete(k)
    return url.toString().replace(/\?$/, '')
  } catch { return u.replace(/[?&]utm_[^&]*$/i, '') }
}

const docs = await client.fetch(`*[_type=="blogs" && !(_id in path("drafts.**")) && defined(faqs) && count(faqs)>0]{_id, blogTitle, primaryKeyword, targetLocation, reviewedBy, secondaryKeywords, keyTakeaways, faqs, sources}`)
const undo = []
let n = 0
for (const d of docs) {
  const set = {}
  for (const f of ['blogTitle', 'primaryKeyword', 'targetLocation', 'reviewedBy']) {
    if (typeof d[f] === 'string' && sp(d[f]) !== d[f]) set[f] = sp(d[f])
  }
  if (d.secondaryKeywords?.some((x) => sp(x) !== x)) set.secondaryKeywords = d.secondaryKeywords.map(sp)
  if (d.keyTakeaways?.some((x) => sp(x) !== x)) set.keyTakeaways = d.keyTakeaways.map(sp)
  if (d.faqs?.some((x) => unnum(sp(x.question)) !== x.question || sp(x.answer) !== x.answer))
    set.faqs = d.faqs.map((x) => ({ ...x, question: unnum(sp(x.question)), answer: sp(x.answer) }))
  if (d.sources?.some((x) => stripUtm(x.url) !== x.url || sp(x.label) !== x.label))
    set.sources = d.sources.map((x) => ({ ...x, label: sp(x.label), url: stripUtm(x.url) }))
  if (!Object.keys(set).length) continue
  n++
  console.log(d._id.slice(0, 8), Object.keys(set).join(', '))
  if (APPLY) {
    undo.push({ _id: d._id, previous: Object.fromEntries(Object.keys(set).map((k) => [k, d[k]])) })
    await client.patch(d._id).set(set).commit()
  }
}
console.log(`${DATASET}: ${n} of ${docs.length} populated posts ${APPLY ? 'patched' : 'need cleanup (dry run)'}`)
if (APPLY) {
  const out = path.join(os.homedir(), 'taylor-backups', `blog-clean-undo-${DATASET}-${Date.now()}.json`)
  fs.writeFileSync(out, JSON.stringify(undo, null, 1))
  console.log('undo file:', out)
}
