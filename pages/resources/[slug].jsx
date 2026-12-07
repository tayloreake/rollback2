import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Jumbotron from '../../components/jumbotron'
import { clampTitle } from '../../lib/seoPages/clamp'
import { RESOURCES, getResource } from '../../lib/resources'

const SITE = 'https://taylorea.com'

export default function ResourcePage({ slug }) {
  const r = getResource(slug)
  const url = `${SITE}/resources/${r.slug}`
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Resources', item: `${SITE}/resources` },
        { '@type': 'ListItem', position: 3, name: r.short, item: url },
      ],
    },
    r.type === 'glossary'
      ? {
          '@context': 'https://schema.org',
          '@type': 'DefinedTermSet',
          name: r.title,
          url,
          hasDefinedTerm: r.items.map(([t, d]) => ({ '@type': 'DefinedTerm', name: t, description: d })),
        }
      : { '@context': 'https://schema.org', '@type': 'WebPage', name: r.title, description: r.description, url, publisher: { '@type': 'Organization', name: 'Taylor Movers Kenya', url: SITE } },
  ]

  return (
    <>
      <Head>
        <title>{clampTitle(`${r.title} | Taylor Movers Kenya`)}</title>
        <meta name="description" content={r.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={r.title} />
        <meta property="og:description" content={r.description} />
        <meta property="og:url" content={url} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </Head>
      <div className="h-[100px] md:h-[80px]"></div>
      <Jumbotron image={'taylor-movers-kenya-packing-boxes.png'} text={r.short} alt={r.title} />
      <div className="container pt-12 pb-16 max-w-4xl">
        <nav className="mb-4 text-sm text-gray-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#FF5000]">Home</Link> / <Link href="/resources" className="hover:text-[#FF5000]">Resources</Link>
        </nav>
        <h1 className="mb-4 text-3xl font-bold text-[#FF5000] md:text-4xl">{r.title}</h1>
        <p className="mb-8 text-lg text-gray-600">{r.intro}</p>

        {r.type === 'glossary' && (
          <dl className="space-y-5">
            {r.items.map(([term, def]) => (
              <div key={term} className="border-b border-gray-200 pb-4">
                <dt className="font-semibold text-gray-900">{term}</dt>
                <dd className="mt-1 text-gray-700">{def}</dd>
              </div>
            ))}
          </dl>
        )}

        {r.type === 'list' &&
          r.sections.map(([heading, points]) => (
            <section key={heading} className="mb-8">
              <h2 className="mb-3 text-2xl font-semibold text-gray-900">{heading}</h2>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                {points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </section>
          ))}

        {r.note && <p className="mt-6 rounded-lg bg-orange-50 p-4 text-gray-700">{r.note}</p>}

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/quote" className="rounded-lg bg-[#FF5000] px-6 py-3 font-semibold text-white">Get a free quote</Link>
          <Link href="/resources" className="rounded-lg border border-[#FF5000] px-6 py-3 font-semibold text-[#FF5000]">More resources</Link>
        </div>
      </div>
    </>
  )
}

export async function getStaticPaths() {
  return { paths: RESOURCES.map((r) => ({ params: { slug: r.slug } })), fallback: false }
}

export async function getStaticProps({ params }) {
  return { props: { slug: params.slug } }
}
