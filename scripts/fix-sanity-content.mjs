// Fixes unsourced / inconsistent claims and broken slugs in the Taylor Sanity dataset.
// Usage:
//   node scripts/fix-sanity-content.mjs            -> DRY RUN (read-only, prints every change)
//   SANITY_WRITE_TOKEN=... node scripts/fix-sanity-content.mjs --apply
// Idempotent: re-running after --apply finds nothing to change. Old slugs are 301'd in next.config.js.
import { createClient } from '@sanity/client'

const APPLY = process.argv.includes('--apply')
const client = createClient({
  projectId: 'bsg3746e',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: APPLY ? process.env.SANITY_WRITE_TOKEN : undefined,
})
if (APPLY && !process.env.SANITY_WRITE_TOKEN) { console.error('SANITY_WRITE_TOKEN required with --apply'); process.exit(1) }

// Figures must match lib/siteStats.js (owner-confirmed 30 Nov 2026; founding year 2008).
const TEXT_RULES = [
  [/over 40,000 (successful )?moves/g, 'over 48,000 $1moves'],
  [/Since 2011,/g, 'Since 2008,'],
  [/backed by over a decade of trusted service/g, 'backed by trusted service since 2008'],
  [/With decades of experience,/g, 'Since 2008,'],
  [/we delivered 100% damage-free results/g, 'we delivered the move with no damage reported'],
  [/ 100% damage-free delivery with zero delays/g, ' No damage reported and no delays'],
  [/100% on-time delivery/g, 'On-time delivery'],
  [/Zero loss or damage/g, 'No loss or damage reported'],
]
const SLUG_RENAMES = {
  'from-visas-to-work-permits-understanding-4-kenya-s-immigration-system': 'understanding-kenyas-immigration-system-visas-work-permits',
  'from-nairobi-to-london-how-taylor-movers-relocated-a-corporate-executive-s-household-without': 'from-nairobi-to-london-relocating-a-corporate-executives-household',
  'don-t-get-surprised-by-moving-costs-a-guide-to-local-moving-services-and-their-prices': 'dont-get-surprised-by-moving-costs-local-moving-prices',
  'nairobi-to-washington-d-c': 'nairobi-to-washington-dc',
  'moving-during-kenya-s-rainy-season-7-tips': 'moving-during-kenyas-rainy-season-7-tips',
}
const SKIP_KEYS = new Set(['_id', '_type', '_rev', '_createdAt', '_updatedAt', '_key', 'slug', 'asset', '_ref'])

function rewrite(v) {
  if (typeof v === 'string') return TEXT_RULES.reduce((s, [re, to]) => s.replace(re, to), v)
  if (Array.isArray(v)) return v.map(rewrite)
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, SKIP_KEYS.has(k) ? x : rewrite(x)]))
  return v
}

const docs = await client.fetch(`*[!(_type match "system.*") && !(_type match "sanity.*") && _type != "galleryAlbum" && !(_id in path("drafts.**"))]`)
let changed = 0
for (const d of docs) {
  const set = {}
  for (const [k, v] of Object.entries(d)) {
    if (SKIP_KEYS.has(k)) continue
    const nv = rewrite(v)
    if (JSON.stringify(nv) !== JSON.stringify(v)) set[k] = nv
  }
  const old = d.slug?.current
  if (d._type === 'blogs' && SLUG_RENAMES[old]) set.slug = { ...d.slug, current: SLUG_RENAMES[old] }
  if (!Object.keys(set).length) continue
  changed++
  console.log(`${d._type} ${d._id} ${old || ''} -> fields: ${Object.keys(set).join(', ')}${set.slug ? `  [slug ${old} => ${set.slug.current}]` : ''}`)
  if (APPLY) await client.patch(d._id).set(set).commit()
}
console.log(`${APPLY ? 'APPLIED' : 'DRY RUN'}: ${changed} document(s)`)
