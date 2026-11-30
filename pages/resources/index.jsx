import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Jumbotron from '../../components/jumbotron'
import { RESOURCES } from '../../lib/resources'

export default function ResourcesIndex() {
  const title = 'Moving Resources | Taylor Movers Kenya'
  const description = 'Free moving guides for Kenya: how to choose a mover, a moving checklist, a glossary of moving terms and what to carry yourself.'
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://taylorea.com/resources" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://taylorea.com/resources" />
      </Head>
      <div className="h-[100px] md:h-[80px]"></div>
      <Jumbotron image={'taylor-movers-kenya-packing-boxes.png'} text={'Moving Resources'} alt={'Moving resources and guides from Taylor Movers Kenya'} />
      <div className="container pt-12 pb-16">
        <h1 className="mb-4 text-4xl font-bold text-[#FF5000]">Moving resources</h1>
        <p className="mb-10 max-w-3xl text-lg text-gray-600">{description}</p>
        <div className="grid gap-6 md:grid-cols-2">
          {RESOURCES.map((r) => (
            <Link key={r.slug} href={`/resources/${r.slug}`} className="block rounded-xl border border-gray-200 p-6 hover:border-[#FF5000] hover:shadow-md">
              <h2 className="mb-2 text-xl font-semibold text-gray-900">{r.short}</h2>
              <p className="text-gray-600">{r.description}</p>
              <span className="mt-3 inline-block font-semibold text-[#FF5000]">Read more</span>
            </Link>
          ))}
          <Link href="/faq" className="block rounded-xl border border-gray-200 p-6 hover:border-[#FF5000] hover:shadow-md">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">Frequently asked questions</h2>
            <p className="text-gray-600">Answers about our services, process and pricing.</p>
            <span className="mt-3 inline-block font-semibold text-[#FF5000]">Read more</span>
          </Link>
        </div>
      </div>
    </>
  )
}
