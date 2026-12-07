// Convert legacy relatedServices references to {service, reason} objects, deduplicated.
// Usage: node scripts/migrate-related-services.mjs [--dataset dev|production] [--apply]
// Dry run by default. Needs SANITY_API_TOKEN (.env.local). Writes an undo file to ~/taylor-backups/.
import { createClient } from "../node_modules/@sanity/client/dist/index.js"
import fs from "fs"
import os from "os"
import path from "path"

const args = process.argv.slice(2)
const dataset = args.includes("--dataset") ? args[args.indexOf("--dataset") + 1] : "dev"
const apply = args.includes("--apply")
const MAP = {
  "residential-moves": "home",
  "office-moves": "office",
  "international-moves": "intl",
  "warehousing-and-storage": "storage",
}
const client = createClient({
  projectId: "bsg3746e",
  dataset,
  apiVersion: "2023-05-03",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

const docs = await client.fetch(
  `*[_type=="blogs" && count(relatedServices[_type=="reference"])>0]{_id, blogTitle, relatedServices[]{_key,_type,service,reason,_ref,"slug":@->slug.current}}`
)
const undo = []
let n = 0
for (const d of docs) {
  const seen = new Set()
  const next = []
  for (const s of d.relatedServices) {
    const key = s._type === "reference" ? MAP[s.slug] : s.service
    if (!key || seen.has(key)) continue
    seen.add(key)
    next.push(
      s._type === "reference"
        ? { _type: "relatedService", _key: s._key, service: key }
        : { _type: "relatedService", _key: s._key, service: key, reason: s.reason }
    )
  }
  const before = await client.fetch(`*[_id==$id][0].relatedServices`, { id: d._id })
  undo.push({ _id: d._id, relatedServices: before })
  console.log(`${apply ? "APPLY" : "DRY"} ${d._id} ${d.blogTitle}: ${before.length} -> ${next.map((x) => x.service).join(", ")}`)
  if (apply) await client.patch(d._id).set({ relatedServices: next }).commit()
  n++
}
if (apply && n) {
  const f = path.join(os.homedir(), "taylor-backups", `undo-related-services-${dataset}-${Date.now()}.json`)
  fs.writeFileSync(f, JSON.stringify(undo, null, 2))
  console.log("undo file:", f)
}
console.log(`${n} docs ${apply ? "migrated" : "would change"} on ${dataset}`)
