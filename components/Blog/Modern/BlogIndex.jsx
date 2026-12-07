import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import imageUrlBuilder from '@sanity/image-url'
import clientConfig from '../../../sanity/config/client-config'
import { formatDate } from '../../../utils/formatDate'
import s from '../../../styles/BlogApple.module.css'

const builder = imageUrlBuilder(clientConfig)
// urlFor(...).url() throws on malformed image refs; never let one bad post break the index.
const imageUrl = (img, w) => {
  try {
    return img ? builder.image(img).width(w).auto('format').quality(80).url() : null
  } catch {
    return null
  }
}
const cats = (b) => (b.blogCategories || []).map((c) => c?.category).filter(Boolean)
const href = (b) => `/blog/${b.slug.current}`

const Media = ({ blog, w, sizes, priority = false }) => {
  const src = imageUrl(blog.blogImage, w)
  if (!src) return <div className={s.placeholder}>{(blog.blogTitle || 'T').trim().charAt(0)}</div>
  const alt = blog.blogImage?.alt || blog.blogTitle || ''
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />
}

const Search = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
)

export default function BlogIndex({ blogs = [] }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('')

  const posts = useMemo(() => blogs.filter((b) => b?.slug?.current), [blogs])

  const categories = useMemo(() => {
    const count = new Map()
    posts.forEach((b) => new Set(cats(b)).forEach((c) => count.set(c, (count.get(c) || 0) + 1)))
    return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 9)
  }, [posts])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((b) => {
      if (active && !cats(b).includes(active)) return false
      if (!q) return true
      return (
        b.blogTitle?.toLowerCase().includes(q) ||
        b.blogExcerpt?.toLowerCase().includes(q) ||
        (b.blogTags || []).some((t) => t?.tag?.toLowerCase().includes(q)) ||
        cats(b).some((c) => c.toLowerCase().includes(q))
      )
    })
  }, [posts, active, query])

  const filtering = Boolean(query.trim() || active)
  // Lead with the newest post that has a sharp photo (>= 1200px wide); it is hidden from the grid to avoid a duplicate.
  const lead = !filtering ? posts.find((b) => b.blogImage && (b.imgW || 0) >= 1200) : null
  const grid = lead ? filtered.filter((b) => b._id !== lead._id) : filtered
  const clear = () => { setQuery(''); setActive('') }

  return (
    <div className={s.root}>
      <div className={s.wrap}>
        <header className={s.hero}>
          <p className={s.eyebrow}>The Taylor Movers Journal</p>
          <h1 className={s.title}>Moving, made clear.</h1>
          <p className={s.sub}>Guides, checklists and real moves from Nairobi&rsquo;s movers since 2008.</p>

          <div className={s.search}>
            <span className={s.searchIcon}><Search /></span>
            <input
              className={s.input}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              aria-label="Search articles"
            />
          </div>

          <nav className={s.pills} aria-label="Article categories">
            <button type="button" className={`${s.pill} ${!active ? s.pillActive : ''}`} onClick={() => setActive('')}>
              All<span className={s.count}>{posts.length}</span>
            </button>
            {categories.map(([name, n]) => (
              <button
                key={name}
                type="button"
                className={`${s.pill} ${active === name ? s.pillActive : ''}`}
                onClick={() => setActive(active === name ? '' : name)}
              >
                {name}<span className={s.count}>{n}</span>
              </button>
            ))}
          </nav>
        </header>

        {lead && (
          <Link href={href(lead)} className={s.featured}>
            <div className={s.featuredMedia}>
              <Media blog={lead} w={1400} sizes="(min-width: 900px) 640px, 100vw" priority />
            </div>
            <div className={s.featuredBody}>
              {cats(lead)[0] && <span className={s.tag}>{cats(lead)[0]}</span>}
              <h2 className={s.featuredTitle}>{lead.blogTitle?.trim()}</h2>
              {lead.blogExcerpt && <p className={s.excerpt}>{lead.blogExcerpt}</p>}
              <span className={s.meta}>{[lead.author?.authorName, formatDate(lead.date)].filter(Boolean).join(' · ')}</span>
              <span className={s.more}>Read the story &rarr;</span>
            </div>
          </Link>
        )}

        <section aria-label="Articles">
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>{filtering ? 'Results' : 'Latest'}</h2>
            {filtering && (
              <span className={s.resultNote}>
                {filtered.length} article{filtered.length === 1 ? '' : 's'}
                {active ? ` in ${active}` : ''}
                {query.trim() ? ` for “${query.trim()}”` : ''}
              </span>
            )}
          </div>

          {grid.length > 0 ? (
            <div className={s.grid}>
              {grid.map((b, i) => (
                <Link key={b._id || b.slug.current} href={href(b)} className={s.card} style={{ '--i': Math.min(i, 12) }}>
                  <div className={s.cardMedia}>
                    <Media blog={b} w={800} sizes="(min-width: 980px) 360px, (min-width: 640px) 50vw, 100vw" />
                  </div>
                  <div className={s.cardBody}>
                    {cats(b)[0] && <span className={s.tag}>{cats(b)[0]}</span>}
                    <h3 className={s.cardTitle}>{b.blogTitle?.trim()}</h3>
                    {b.blogExcerpt && <p className={s.cardExcerpt}>{b.blogExcerpt}</p>}
                    <span className={s.meta}>{[formatDate(b.date), b.author?.authorName].filter(Boolean).join(' · ')}</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className={s.empty}>
              <h3 className={s.emptyTitle}>No articles found</h3>
              <p className={s.emptyText}>{filtering ? 'Try a different search or category.' : 'New guides are on the way.'}</p>
              {filtering && <button type="button" className={s.btn} onClick={clear}>Clear filters</button>}
            </div>
          )}
        </section>

        <section className={s.cta} aria-label="Get a quote">
          <h2 className={s.ctaTitle}>Planning a move?</h2>
          <p className={s.ctaText}>Tell us where from and where to. We&rsquo;ll confirm your quote in writing.</p>
          <div className={s.ctaRow}>
            <Link href="/quote" className={s.btn}>Get a free quote</Link>
            <Link href="/services" className={s.btnGhost}>Explore services</Link>
          </div>
        </section>
      </div>
    </div>
  )
}
