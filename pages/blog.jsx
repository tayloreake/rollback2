import React from "react"
import Head from "next/head"
import BlogIndex from "../components/Blog/Modern/BlogIndex"
import ErrorBoundary from "../components/Blog/ErrorBoundary"
import { getBlogs } from "../sanity/sanity-utils"
import getPageMetadata from "../SEO/seo"

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://taylorea.com"

const Blog = ({ blogs }) => {
  const seoData = getPageMetadata("blog", {
    customTitle: "Moving Blog | Taylor Movers Nairobi",
    customDescription:
      "Expert moving tips, guides and company news from Taylor Movers Kenya — Nairobi’s trusted movers since 2008.",
  })

  const posts = (blogs || []).filter((b) => b?.slug?.current).slice(0, 30)
  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Taylor Movers Journal",
    url: `${SITE}/blog`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE}/blog/${b.slug.current}`,
        name: (b.blogTitle || "").trim(),
      })),
    },
  }

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <link rel="canonical" href={seoData.canonical} />
        <meta property="og:title" content={seoData.openGraph.title} />
        <meta property="og:description" content={seoData.openGraph.description} />
        <meta property="og:type" content={seoData.openGraph.type} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      </Head>
      <ErrorBoundary>
        <BlogIndex blogs={blogs} />
      </ErrorBoundary>
    </>
  )
}

export default Blog

export async function getServerSideProps({ res }) {
  res.setHeader("Cache-Control", "public, s-maxage=10, stale-while-revalidate=59")
  const blogs = await getBlogs()
  return { props: { blogs } }
}
