import React from "react"
import { getBlog, getBlogSlugByPreviousSlug } from "../../sanity/sanity-utils"
import Image from "next/image"
import { urlFor } from '../../lib/sanity'
import { portableTextComponents } from "../../components/portable-text"
import { PortableText } from '@portabletext/react'
import ArticleView from "../../components/Blog/Modern/ArticleView"
import ErrorBoundary from "../../components/Blog/ErrorBoundary"
import { BsCalendar, BsHeart, BsBookmark, BsShare, BsArrowLeft } from "react-icons/bs"
import Link from "next/link"
import Head from "next/head"
import { NOINDEX_POSTS } from "../../lib/noindexPosts"
import { SLUG_RENAMES, RETIRED_POSTS } from "../../lib/blogRedirects"
import { formatDate } from "../../utils/formatDate"
import { BlogThemeProvider, useBlogTheme } from "../../contexts/BlogThemeContext"

// urlFor(...).url() THROWS on malformed/missing Sanity images — that was the
// production 500 (e.g. "From Nairobi to Mombasa" with a bad image ref).
// Every image render must go through this safe helper (returns null, never throws).
const safeImageUrl = (img) => {
  try {
    if (!img) return null
    return urlFor(img).url()
  } catch {
    return null
  }
}

const BlogPostContent = ({ blog }) => {
  const { theme } = useBlogTheme()
  
  // Handle case where blog is null or undefined
  if (!blog) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
      }`}>
        <div className="text-center">
          <h1 className={`text-2xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>Blog post not found</h1>
          <Link href="/blog">
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg transition-colors">
              Back to Blog
            </button>
          </Link>
        </div>
      </div>
    )
  }
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: blog?.blogTitle || 'Blog Post',
          text: blog?.blogExcerpt || 'Check out this blog post',
          url: window.location.href,
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  // Simplified sidebar for individual post
  return (
    <>
      <Head>
        <title>{blog?.metaTitle || blog?.blogTitle || 'Blog Post'}</title>
        <meta name="description" content={blog?.metaDescription || blog?.blogExcerpt || ''} />
        <link rel="canonical" href={blog?.canonicalUrl || `https://taylorea.com/blog/${blog?.slug?.current || ''}`} />
        {(NOINDEX_POSTS.includes(blog?.slug?.current) || blog?.noIndex) && <meta name="robots" content="noindex, follow" />}
        <meta property="og:title" content={blog?.metaTitle || blog?.blogTitle || 'Blog Post'} />
        <meta property="og:description" content={blog?.metaDescription || blog?.blogExcerpt || ''} />
        {blog?.blogImage && safeImageUrl(blog.blogImage) && (
          <meta property="og:image" content={safeImageUrl(blog.blogImage)} />
        )}
        <meta property="og:type" content="article" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            dateModified: blog?.lastUpdated || blog?._updatedAt,
            image: safeImageUrl(blog?.blogImage) || undefined,
            mainEntityOfPage: `https://taylorea.com/blog/${blog?.slug?.current || ''}`,
            keywords: [blog?.primaryKeyword, ...(blog?.secondaryKeywords || [])].filter(Boolean).join(', ') || undefined,
            headline: blog?.blogTitle,
            description: blog?.blogExcerpt,
            datePublished: blog?.date,
            author: blog?.author?.authorName ? { '@type': 'Person', name: blog.author.authorName } : undefined,
          }) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://taylorea.com/' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://taylorea.com/blog' },
              { '@type': 'ListItem', position: 3, name: blog?.blogTitle },
            ],
          }) }}
        />
        {blog?.faqs?.length > 0 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: blog.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
            }) }}
          />
        )}
      </Head>

      <ArticleView blog={blog} imageSrc={safeImageUrl(blog?.blogImage)} />
    </>
  )
}

export async function getServerSideProps(context) {
  const { id: slug = "" } = context.params

  // Reject malformed slugs early (never hit Sanity with garbage).
  if (!slug || typeof slug !== "string" || slug.length > 200 || /["'${}<>\\]/.test(slug)) {
    return { notFound: true }
  }

  if (RETIRED_POSTS[slug]) {
    return { redirect: { destination: RETIRED_POSTS[slug], permanent: true } }
  }

  try {
    const blog = await getBlog(slug)

    // Renamed slug: once Sanity has the new slug the old one resolves to nothing -> 301 to the new URL.
    if (!blog && SLUG_RENAMES[slug]) {
      return { redirect: { destination: `/blog/${SLUG_RENAMES[slug]}`, permanent: true } }
    }

    if (!blog) {
      const current = await getBlogSlugByPreviousSlug(slug)
      if (current) return { redirect: { destination: `/blog/${current}`, permanent: true } }
    }

    // If blog is not found, return null
    if (!blog) {
      // Real 404 (not a 200 "not found" page) so Google drops dead URLs.
      return { notFound: true }
    }

    return {
      props: {
        blog,
      },
    }
  } catch (error) {
    console.error('Error fetching blog:', error)
    return {
      props: {
        blog: null,
      },
    }
  }
}

const Blog = (props) => {
  return (
    <ErrorBoundary>
      <BlogThemeProvider>
        <BlogPostContent {...props} />
      </BlogThemeProvider>
    </ErrorBoundary>
  )
}

export default Blog
