import SeoLandingPage from '../../components/Services/SeoLandingPage'
import { allServices } from '../../lib/seoPages'

export default function ServiceLanding({ page }) {
  return <SeoLandingPage page={page} />
}

export async function getStaticPaths() {
  return { paths: allServices.map((p) => ({ params: { slug: p.slug } })), fallback: false }
}

export async function getStaticProps({ params }) {
  const page = allServices.find((p) => p.slug === params.slug)
  if (!page) return { notFound: true }
  return { props: { page } }
}
