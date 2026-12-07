import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import dynamic from 'next/dynamic'
const QuoteModal = dynamic(() => import('../Quote/QuoteModal'), { ssr: false, loading: () => null })

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://taylorea.com'
const PHONE_DISPLAY = '0721 410 517'
const PHONE_TEL = '+254721410517'

// One template for every Sanity-or-data driven service and location page.
// `page` shape: { path, kind: 'service'|'location', name, title, metaTitle,
// metaDescription, h1, directAnswer, intro, sections[{heading, body[], bullets[]}],
// steps[{title, text}], faqs[{q, a}], related[{label, href}], area?, lastUpdated }
const SeoLandingPage = ({ page, gallery = [] }) => {
  const url = `${SITE}${page.path}`
  const company = {
    '@type': 'MovingCompany',
    '@id': `${SITE}/#organization`,
    name: 'Taylor Movers Kenya',
    legalName: 'Taylor Removal Solutions Limited',
    url: SITE,
    telephone: PHONE_TEL,
    email: 'info@taylorea.com',
    foundingDate: '2008',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Nazarene Complex Suite 1, Ngong Road',
      addressLocality: 'Nairobi',
      addressCountry: 'KE',
    },
  }
  const graph = [
    {
      '@type': 'WebPage',
      '@id': url,
      url,
      name: page.metaTitle,
      description: page.metaDescription,
      dateModified: page.lastUpdated,
      isPartOf: { '@id': `${SITE}/#website` },
    },
    {
      '@type': 'Service',
      name: page.name,
      serviceType: page.name,
      provider: company,
      areaServed: [
        ...(page.area ? [{ '@type': 'Place', name: page.area }] : []),
        { '@type': 'Country', name: 'Kenya' },
        { '@type': 'Place', name: 'Worldwide (international moves to and from any country)' },
      ],
      url,
    },
    {
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.kind === 'location' ? 'Movers by area' : 'Services',
          item: `${SITE}${page.kind === 'location' ? '/movers' : '/services'}`,
        },
        { '@type': 'ListItem', position: 3, name: page.name, item: url },
      ],
    },
  ]

  return (
    <div className="w-full">
      <Head>
        <title>{page.metaTitle}</title>
        <meta name="description" content={page.metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={page.metaTitle} />
        <meta property="og:description" content={page.metaDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${SITE}/assets/General/logo.png`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
        />
      </Head>

      <section className="bg-[#313D39] text-white py-12 md:py-16">
        <div className="container">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-300 mb-4">
            <Link href="/">Home</Link> / <Link href={page.kind === 'location' ? '/movers' : '/services'}>{page.kind === 'location' ? 'Movers by area' : 'Services'}</Link> / {page.name}
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{page.h1}</h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-3xl mb-6">{page.directAnswer}</p>
          <div className="flex flex-wrap items-center gap-3">
            <QuoteModal quotebtn="orange" />
            <a href={`tel:${PHONE_TEL}`} className="px-4 py-3 rounded-2xl border border-white font-semibold">
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={`https://wa.me/${PHONE_TEL.replace('+', '')}`}
              className="px-4 py-3 rounded-2xl border border-white font-semibold"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <article className="container my-10 max-w-4xl">
        {page.intro.map((p, i) => (
          <p key={i} className="text-lg text-gray-700 mb-4">{p}</p>
        ))}

        {page.sections.map((s) => (
          <section key={s.heading} className="my-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#FF5000] mb-3">{s.heading}</h2>
            {(s.body || []).map((p, i) => (
              <p key={i} className="text-gray-700 mb-3">{p}</p>
            ))}
            {s.bullets && (
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="my-10">
          <h2 className="text-2xl md:text-3xl font-bold text-[#FF5000] mb-4">How the move works</h2>
          <ol className="space-y-4">
            {page.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#FF5000] text-white font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-lg">{s.title}</h3>
                  <p className="text-gray-700">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="my-10 rounded-xl border border-orange-200 bg-orange-50 p-6">
          <h2 className="text-2xl font-bold mb-2">We move across Kenya and worldwide</h2>
          <p className="text-gray-700">
            Taylor Movers moves homes and offices in Nairobi, across the whole of Kenya, and internationally, to and
            from any country worldwide. Tell us where you are moving from and to in the quote form.
          </p>
          <ul className="flex flex-wrap gap-4 mt-3">
            <li><Link href="/services/long" className="underline text-[#FF5000]">Long-distance moves in Kenya</Link></li>
            <li><Link href="/services/intl" className="underline text-[#FF5000]">International moves</Link></li>
            <li><Link href="/movers" className="underline text-[#FF5000]">All areas we serve</Link></li>
          </ul>
        </section>

        {gallery.length > 0 && (
          <section className="my-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#FF5000] mb-4">Photos from real Taylor Movers jobs</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {gallery.map((g) => (
                <figure key={g.url} className="m-0">
                  <img
                    src={`${g.url}?w=600&auto=format&q=75`}
                    alt={g.alt}
                    width={g.width}
                    height={g.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-40 md:h-44 object-cover rounded-lg"
                  />
                  {g.caption && <figcaption className="text-xs text-gray-500 mt-1">{g.caption}</figcaption>}
                </figure>
              ))}
            </div>
            <p className="mt-3">
              <Link href="/gallery" className="underline text-[#FF5000]">See the full gallery</Link>
            </p>
          </section>
        )}

        <section className="my-10 rounded-xl bg-gray-50 border border-gray-200 p-6">
          <h2 className="text-2xl font-bold mb-2">Get your free quote</h2>
          <p className="text-gray-700 mb-4">
            We quote each move individually, because inventory, access, floors, distance and date drive the price. A
            quote is free and carries no obligation. Tell us the details and we will confirm the price in writing.
          </p>
          <QuoteModal quotebtn="orange" />
        </section>

        <section className="my-10">
          <h2 className="text-2xl md:text-3xl font-bold text-[#FF5000] mb-4">Frequently asked questions</h2>
          <div className="space-y-5">
            {page.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-lg">{f.q}</h3>
                <p className="text-gray-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="my-10">
          <h2 className="text-2xl font-bold mb-3">See our work and related services</h2>
          <ul className="flex flex-wrap gap-3">
            <li>
              <Link href="/gallery" className="underline text-[#FF5000]">Photos from real moves</Link>
            </li>
            <li>
              <Link href="/reviews" className="underline text-[#FF5000]">Customer reviews</Link>
            </li>
            {page.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="underline text-[#FF5000]">{r.label}</Link>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-500 mt-6">Last updated {page.lastUpdated}</p>
        </section>
      </article>
    </div>
  )
}

export default SeoLandingPage
