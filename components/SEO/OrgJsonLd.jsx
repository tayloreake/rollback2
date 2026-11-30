import Head from 'next/head'
import { FOUNDED_YEAR } from '../../lib/siteStats'

// Organization markup for pages with none (about, quote). Verified facts only:
// no ratings, no move counts, no insurance claims.
export default function OrgJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Taylor Movers Kenya',
    alternateName: 'Taylor Movers',
    url: 'https://taylorea.com',
    logo: 'https://taylorea.com/assets/General/logo.png',
    foundingDate: String(FOUNDED_YEAR),
    email: 'info@taylorea.com',
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+254721410517', areaServed: 'KE', availableLanguage: ['English', 'Swahili'] },
      { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+254759222111', areaServed: 'KE' },
    ],
    location: [
      { '@type': 'Place', name: 'Nairobi Office', address: { '@type': 'PostalAddress', streetAddress: 'Nazarene Complex Suite 1, Central Church of the Nazarene, Ngong Road', addressLocality: 'Nairobi', addressCountry: 'KE' } },
      { '@type': 'Place', name: 'Warehouse', address: { '@type': 'PostalAddress', streetAddress: 'Emerald Business Park Warehouse, Kutch Road, Off Mombasa Road', addressLocality: 'Nairobi', addressCountry: 'KE' } },
    ],
    sameAs: [
      'https://www.facebook.com/taylormoversea',
      'https://www.instagram.com/taylormoverske',
      'https://twitter.com/taylormoverske',
      'https://www.linkedin.com/company/taylor-movers-ea/',
    ],
  }
  return (
    <Head>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    </Head>
  )
}
