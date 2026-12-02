import SeoLandingPage from '../../components/Services/SeoLandingPage'
import { allLocations } from '../../lib/seoPages'

export default function LocationLanding({ page }) {
  return <SeoLandingPage page={page} />
}

export async function getStaticPaths() {
  return { paths: allLocations.map((p) => ({ params: { location: p.slug } })), fallback: false }
}

export async function getStaticProps({ params }) {
  const page = allLocations.find((p) => p.slug === params.location)
  if (!page) return { notFound: true }
  return { props: { page } }
}
