import Gallery from "../gallery"
import { getGalleryAlbums } from "../../sanity/sanity-utils"
import { GALLERY_CATEGORIES } from "../../utils/galleryCategories"

export default function GalleryCategory(props) {
  return <Gallery {...props} />
}

export async function getStaticPaths() {
  return { paths: GALLERY_CATEGORIES.map((c) => ({ params: { category: c.id } })), fallback: false }
}

export async function getStaticProps({ params }) {
  if (!GALLERY_CATEGORIES.some((c) => c.id === params.category)) return { notFound: true }
  try {
    const albums = await getGalleryAlbums()
    return { props: { albums: albums || [], category: params.category }, revalidate: 60 }
  } catch (e) {
    console.error("Gallery Sanity fetch failed:", e?.message)
    return { props: { albums: [], category: params.category }, revalidate: 60 }
  }
}
