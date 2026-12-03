// Applies reviewed alt text from a proposals JSON to galleryAlbum images.
// Usage: node scripts/apply-gallery-alts.mjs <proposals.json> [--dataset dev|production] [--apply]
// Dry run by default; dataset defaults to dev. Skips rows marked review=CHECK unless --include-check.
// Writes the previous alt values to ~/taylor-backups/ so every change can be reverted.
import { createClient } from '@sanity/client'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
const args = process.argv.slice(2)
const file = args[0]
const APPLY = args.includes('--apply')
const INCLUDE_CHECK = args.includes('--include-check')
const i = args.indexOf('--dataset')
const DATASET = i >= 0 ? args[i + 1] : 'dev'
const token = process.env.SANITY_API_TOKEN
if (!file || !token) { console.error('usage: node scripts/apply-gallery-alts.mjs proposals.json  (SANITY_API_TOKEN required)'); process.exit(1) }
const rows = JSON.parse(fs.readFileSync(file, 'utf8'))
const client = createClient({ projectId: 'bsg3746e', dataset: DATASET, apiVersion: '2024-01-01', useCdn: false, token })
const todo = rows.filter((r) => r.proposed_alt && (INCLUDE_CHECK || r.review !== 'CHECK') && r.proposed_alt !== r.current_alt)
const undo = todo.map((r) => ({ album: r.album, key: r.key, previous_alt: r.current_alt }))
console.log(`${DATASET}: ${todo.length} of ${rows.length} images to update (${APPLY ? 'APPLY' : 'dry run'})`)
if (APPLY) {
  const out = path.join(os.homedir(), 'taylor-backups', `gallery-alt-undo-${DATASET}-${Date.now()}.json`)
  fs.writeFileSync(out, JSON.stringify(undo, null, 1))
  const byAlbum = {}
  for (const r of todo) (byAlbum[r.album] ||= []).push(r)
  for (const [album, items] of Object.entries(byAlbum)) {
    let tx = client.patch(album)
    for (const r of items) tx = tx.set({ [`images[_key=="${r.key}"].alt`]: r.proposed_alt })
    await tx.commit()
  }
  console.log('applied; undo file:', out)
}
