import React from 'react'
import Head from 'next/head'
import Jumbotron from '../components/jumbotron'
import GoogleReviews from '../components/GoogleReviews'
import { getGoogleReviews } from '../lib/googleReviews'
import { GOOGLE_REVIEW_COUNT_LABEL } from '../lib/siteStats'

export default function ReviewsPage({ google }) {
  const title = 'Customer Reviews | Taylor Movers Kenya'
  const description = `${google.rating.toFixed(1)} on Google from ${google.count.toLocaleString('en-US')} reviews. Read what Nairobi customers say about Taylor Movers.`
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://taylorea.com/reviews" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://taylorea.com/reviews" />
      </Head>
      <div className="h-[100px] md:h-[80px]"></div>
      <Jumbotron
        image={'taylor-movers-kenya-packing-boxes.png'}
        text={'Customer Reviews'}
        alt={'Customer reviews for Taylor Movers Kenya'}
      />
      <div className="container pt-12 pb-16">
        <h1 className="mb-4 text-4xl font-bold text-[#FF5000] md:text-5xl">What customers say</h1>
        <p className="mb-8 max-w-3xl text-lg text-gray-600">
          {GOOGLE_REVIEW_COUNT_LABEL} customers have reviewed us on Google. Here are some of the best, shown exactly as written.
        </p>
        <GoogleReviews data={google} limit={5} />
        <div className="mt-10">
          <a href={google.url} target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg bg-[#FF5000] px-6 py-3 font-semibold text-white">
            Read all reviews on Google
          </a>
        </div>
      </div>
    </>
  )
}

export async function getStaticProps() {
  const google = await getGoogleReviews()
  return { props: { google }, revalidate: 3600 }
}
