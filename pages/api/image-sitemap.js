import { createClient } from "next-sanity"
import clientConfig from "../../sanity/config/client-config"
import { GALLERY_CATEGORIES } from "../../utils/galleryCategories"

// Serves /image-sitemap.xml (rewritten in next.config.js). One <url> per gallery
// category page, with an <image:image> entry for every published photo.
const esc = (s) =>
  String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

export default async function handler(req, res) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://taylorea.com"
  let albums = []
  try {
    albums = await createClient(clientConfig).fetch(
      `*[_type == "galleryAlbum" && !(_id in path('drafts.**'))]{ category, _updatedAt, "images": images[defined(asset) && decorative != true]{ alt, caption, "url": asset->url } }`
    )
  } catch (e) {
    console.error("image-sitemap fetch failed:", e?.message)
  }
  const blocks = GALLERY_CATEGORIES.map((c) => {
    const inCat = (albums || []).filter((a) => a.category === c.id)
    const imgs = inCat.flatMap((a) => a.images || []).filter((i) => i?.url)
    if (!imgs.length) return ""
    const lastmod = inCat.map((a) => a._updatedAt).filter(Boolean).sort().pop()
    const tags = imgs
      .map(
        (i) =>
          `    <image:image><image:loc>${esc(i.url)}</image:loc>` +
          (i.caption ? `<image:caption>${esc(i.caption)}</image:caption>` : "") +
          (i.alt ? `<image:title>${esc(i.alt)}</image:title>` : "") +
          `</image:image>`
      )
      .join("\n")
    return `  <url>\n    <loc>${siteUrl}/gallery/${c.id}</loc>${lastmod ? `\n    <lastmod>${esc(lastmod)}</lastmod>` : ""}\n${tags}\n  </url>`
  })
    .filter(Boolean)
    .join("\n")
  res.setHeader("Content-Type", "application/xml")
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate")
  res.status(200).send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${blocks}\n</urlset>`
  )
}
