import SeoLandingPage from '../../components/Services/SeoLandingPage'
import { allServices } from '../../lib/seoPages'
import { getPageGallery } from '../../lib/seoPages/pageGallery'

export default function ServiceLanding({ page, gallery }) {
  return <SeoLandingPage page={page} gallery={gallery} />
}

export async function getStaticPaths() {
  return { paths: allServices.map((p) => ({ params: { slug: p.slug } })), fallback: false }
}

export async function getStaticProps({ params }) {
  const page = allServices.find((p) => p.slug === params.slug)
  if (!page) return { notFound: true }
  const gallery = await getPageGallery(page)
  return { props: { page, gallery }, revalidate: 3600 }
}
