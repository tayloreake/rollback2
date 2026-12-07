import Head from 'next/head'
import Link from 'next/link'
import { allLocations, allServices } from '../../lib/seoPages'

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://taylorea.com'

export default function MoversHub({ locations, services }) {
  return (
    <div className="container my-12 max-w-4xl">
      <Head>
        <title>Movers Near You in Kenya | Areas We Serve | Taylor Movers Kenya</title>
        <meta
          name="description"
          content="Find Taylor Movers Kenya in your area: Nairobi suburbs, Kiambu, Thika, Mombasa, Kisumu, Nakuru and Eldoret. Local access notes and a free quote for each."
        />
        <link rel="canonical" href={`${SITE}/movers`} />
      </Head>
      <h1 className="text-3xl md:text-4xl font-bold text-[#FF5000] mb-4">Areas we serve</h1>
      <p className="text-lg text-gray-700 mb-8">
        Taylor Movers Kenya has moved homes and offices from Nairobi since 2008. We serve the whole of Kenya and move
        internationally, to and from any country worldwide. Pick your area for local access notes, common questions and
        a free quote. If your area is not listed, submit the quote form and we will confirm.
      </p>
      <ul className="grid sm:grid-cols-2 gap-3 mb-12">
        {locations.map((l) => (
          <li key={l.slug}>
            <Link href={l.path} className="block border rounded-lg p-4 hover:border-[#FF5000]">
              <span className="font-semibold">{l.name}</span>
              <span className="block text-sm text-gray-600">{l.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="text-2xl font-bold mb-4">More services</h2>
      <ul className="flex flex-wrap gap-3">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={s.path} className="underline text-[#FF5000]">{s.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export async function getStaticProps() {
  return {
    props: {
      locations: allLocations.map(({ slug, path, name, blurb }) => ({ slug, path, name, blurb })),
      services: allServices.map(({ slug, path, name }) => ({ slug, path, name })),
    },
  }
}
