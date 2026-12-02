import SeoLandingPage from '../../components/Services/SeoLandingPage'
import { allLocations } from '../../lib/seoPages'
import { getPageGallery } from '../../lib/seoPages/pageGallery'

export default function LocationLanding({ page, gallery }) {
  return <SeoLandingPage page={page} gallery={gallery} />
}

export async function getStaticPaths() {
  return { paths: allLocations.map((p) => ({ params: { location: p.slug } })), fallback: false }
}

export async function getStaticProps({ params }) {
  const page = allLocations.find((p) => p.slug === params.location)
  if (!page) return { notFound: true }
  const gallery = await getPageGallery(page)
  return { props: { page, gallery }, revalidate: 3600 }
}
