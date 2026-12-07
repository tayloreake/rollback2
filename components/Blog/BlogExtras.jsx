import React from 'react'
import Link from 'next/link'

// The six service pages. Editors pick a key in Studio; legacy references map via LEGACY.
const SERVICES = {
  home: { name: 'Household and long distance moves', href: '/services/home' },
  office: { name: 'Office moves', href: '/services/office' },
  corporate: { name: 'Corporate staff relocation', href: '/services/corporate' },
  intl: { name: 'International moves', href: '/services/intl' },
  storage: { name: 'Warehousing and storage', href: '/services/storage' },
  special: { name: 'Special services', href: '/services/special' },
}
const LEGACY = {
  'residential-moves': 'home',
  'office-moves': 'office',
  'international-moves': 'intl',
  'warehousing-and-storage': 'storage',
}
const resolveServices = (list = []) => {
  const seen = new Set()
  return (list || []).reduce((out, s) => {
    const key = s?.service || LEGACY[s?.refSlug]
    if (!key || !SERVICES[key] || seen.has(key)) return out
    seen.add(key)
    out.push({ key, ...SERVICES[key], reason: s.reason })
    return out
  }, [])
}

// Rendered above the article body: direct answer + key takeaways.
export const BlogAnswer = ({ blog, dark }) => {
  const has = blog?.directAnswer || blog?.keyTakeaways?.length
  if (!has) return null
  return (
    <div className={`my-6 rounded-lg border p-5 ${dark ? 'bg-gray-800 border-gray-700 text-gray-200' : 'bg-orange-50 border-orange-200 text-gray-800'}`}>
      {blog.directAnswer && <p className="font-medium">{blog.directAnswer}</p>}
      {blog.keyTakeaways?.length > 0 && (
        <>
          <h2 className="mt-4 mb-2 text-lg font-semibold">Key takeaways</h2>
          <ul className="list-disc pl-5 space-y-1">
            {blog.keyTakeaways.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </>
      )}
    </div>
  )
}

// Rendered below the article body: FAQs, CTA, related reading, sources.
export const BlogFooterExtras = ({ blog, dark }) => {
  const text = dark ? 'text-gray-300' : 'text-gray-700'
  const services = resolveServices(blog?.relatedServices)
  const posts = (blog?.relatedBlogs || []).filter((b) => b?.slug && b?.blogTitle)
  return (
    <div className={text}>
      {blog?.faqs?.length > 0 && (
        <section className="my-8">
          <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
          {blog.faqs.map((f) => (
            <div key={f.question} className="mb-4">
              <h3 className="font-semibold">{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </section>
      )}
      {blog?.ctaHeading && blog?.ctaButtonUrl && (
        <section className="my-8 rounded-lg bg-[#313D39] text-white p-6">
          <h2 className="text-xl font-bold mb-2">{blog.ctaHeading}</h2>
          {blog.ctaText && <p className="mb-4">{blog.ctaText}</p>}
          <Link href={blog.ctaButtonUrl} className="inline-block bg-[#FF5000] px-5 py-3 rounded-xl font-semibold">
            {blog.ctaButtonLabel || 'Get a free quote'}
          </Link>
        </section>
      )}
      {(services.length > 0 || posts.length > 0) && (
        <section className="my-8">
          <h2 className="text-xl font-bold mb-3">Related reading</h2>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.key}><Link className="underline text-[#FF5000]" href={s.href}>{s.name}</Link>{s.reason && <span> – {s.reason}</span>}</li>
            ))}
            {posts.map((b) => (
              <li key={b.slug}><Link className="underline text-[#FF5000]" href={`/blog/${b.slug}`}>{b.blogTitle}</Link></li>
            ))}
          </ul>
        </section>
      )}
      {blog?.sources?.length > 0 && (
        <section className="my-8 text-sm">
          <h2 className="text-lg font-bold mb-2">Sources</h2>
          <ul className="list-disc pl-5">
            {blog.sources.map((s) => (
              <li key={s.url}><a className="underline" href={s.url} rel="noopener noreferrer">{s.label || s.url}</a></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
