import { getGalleryAlbums } from '../../sanity/sanity-utils'

// Which real-job photo categories suit each landing page. Falls back to household + office.
const BY_SLUG = {
  'packing-services': ['crating-services', 'household-moves'],
  'art-and-antiques-moving': ['crating-services', 'household-moves'],
  'medical-and-lab-equipment-moving': ['office-moves', 'crating-services'],
  'safe-and-vault-moving': ['office-moves'],
  'apartment-moving': ['household-moves'],
  'student-moving': ['household-moves'],
  'furniture-assembly': ['household-moves'],
  'same-day-moving': ['household-moves', 'office-moves'],
  'loading-and-offloading': ['household-moves', 'office-moves'],
}
const FALLBACK = ['household-moves', 'office-moves']

const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)

// Up to `max` real Sanity gallery photos (with editor-written alt) for a page.
// Images without alt text are skipped, so nothing is shown that Search cannot describe.
export async function getPageGallery(page, max = 4) {
  let albums = []
  try {
    albums = await getGalleryAlbums()
  } catch {
    return []
  }
  const cats = BY_SLUG[page.slug] || FALLBACK
  const pool = []
  for (const cat of cats) {
    for (const a of albums.filter((x) => x.category === cat)) {
      for (const img of a.images || []) {
        if (img.url && img.alt && img.width && img.height) pool.push(img)
      }
    }
  }
  if (!pool.length) return []
  // Rotate by page slug so pages do not all show the same photos.
  const start = hash(page.slug) % pool.length
  const out = []
  for (let i = 0; i < pool.length && out.length < max; i++) {
    const img = pool[(start + i * 3) % pool.length]
    if (!out.find((o) => o.url === img.url)) out.push(img)
  }
  return out.map(({ url, alt, caption, width, height }) => ({ url, alt, caption: caption || '', width, height }))
}
