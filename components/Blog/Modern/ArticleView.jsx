import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'
import { portableTextComponents } from '../../portable-text'
import { formatDate } from '../../../utils/formatDate'
import s from '../../../styles/ArticleApple.module.css'

const SERVICES = {
  home: { name: 'Household and long distance moves', href: '/services/home' },
  office: { name: 'Office moves', href: '/services/office' },
  corporate: { name: 'Corporate staff relocation', href: '/services/corporate' },
  intl: { name: 'International moves', href: '/services/intl' },
  storage: { name: 'Warehousing and storage', href: '/services/storage' },
  special: { name: 'Special services', href: '/services/special' },
}
const LEGACY = { 'residential-moves': 'home', 'office-moves': 'office', 'international-moves': 'intl', 'warehousing-and-storage': 'storage' }

const resolveServices = (list = []) => {
  const seen = new Set()
  return (list || []).reduce((out, x) => {
    const key = x?.service || LEGACY[x?.refSlug]
    if (!key || !SERVICES[key] || seen.has(key)) return out
    seen.add(key)
    out.push({ key, ...SERVICES[key], reason: x.reason })
    return out
  }, [])
}

const readMinutes = (blocks = []) => {
  const words = (blocks || [])
    .filter((b) => b?._type === 'block')
    .map((b) => (b.children || []).map((c) => c.text || '').join(' '))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 210))
}

// h1 in the body would be a second H1 on the page; demote it.
const bodyComponents = {
  ...portableTextComponents,
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h1: ({ children }) => <h2>{children}</h2>,
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h4>{children}</h4>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
}

export default function ArticleView({ blog, imageSrc }) {
  const bar = useRef(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: blog.blogTitle, text: blog.blogExcerpt, url })
      else { await navigator.clipboard.writeText(url); setToast('Link copied'); setTimeout(() => setToast(''), 2200) }
    } catch { /* user cancelled */ }
  }

  const title = (blog.blogTitle || 'Untitled post').trim()
  const category = (blog.blogCategories || []).map((c) => c?.category).filter(Boolean)[0]
  const author = blog.author?.authorName
  const services = resolveServices(blog.relatedServices)
  const posts = (blog.relatedBlogs || []).filter((b) => b?.slug && b?.blogTitle)
  const mins = readMinutes(blog.blogText)
  const ctaTitle = blog.ctaHeading || 'Planning a move?'
  const ctaText = blog.ctaText || 'Tell us where from and where to. We’ll confirm your quote in writing.'
  const ctaHref = blog.ctaButtonUrl || '/quote'

  return (
    <div className={s.root}>
      <div ref={bar} className={s.progress} aria-hidden="true" />

      <div className={s.wrap}>
        <Link href="/blog" className={s.back}>&lsaquo; The Journal</Link>
        <article>
          <header>
            {category && <span className={s.tag}>{category}</span>}
            <h1 className={s.h1}>{title}</h1>
            {blog.blogExcerpt && <p className={s.lede}>{blog.blogExcerpt}</p>}
            <div className={s.metaRow}>
              <div className={s.byline}>
                <span className={s.avatar} aria-hidden="true">{(author || 'T').charAt(0)}</span>
                <span>
                  <span className={s.bylineName}>{author || 'Taylor Movers'}</span>
                  <span className={s.bylineSub}>
                    {[blog.date ? formatDate(blog.date, 'MMMM DD, YYYY') : null, `${mins} min read`].filter(Boolean).join(' · ')}
                  </span>
                </span>
              </div>
              <span>
                {toast && <span className={s.toast}>{toast} </span>}
                <button type="button" className={s.share} onClick={share}>Share</button>
              </span>
            </div>
          </header>

          {imageSrc && (
            <figure className={s.hero}>
              <div className={s.heroFrame}>
                <Image src={imageSrc} alt={blog.blogImage?.alt || title} fill priority sizes="(min-width: 1020px) 980px, 100vw" style={{ objectFit: 'cover' }} />
              </div>
              {blog.blogImage?.caption && <figcaption className={s.caption}>{blog.blogImage.caption}</figcaption>}
            </figure>
          )}

          <div className={s.wrap} style={{ padding: 0 }}>
            {(blog.directAnswer || blog.keyTakeaways?.length > 0) && (
              <aside className={s.answer} aria-label="Summary">
                <p className={s.answerLabel}>In short</p>
                {blog.directAnswer && <p className={s.answerText}>{blog.directAnswer}</p>}
                {blog.keyTakeaways?.length > 0 && (
                  <>
                    <p className={s.takeTitle}>Key takeaways</p>
                    <ul className={s.take}>{blog.keyTakeaways.map((t) => <li key={t}>{t}</li>)}</ul>
                  </>
                )}
              </aside>
            )}

            {blog.blogText && (
              <div className={s.prose}>
                <PortableText value={blog.blogText} components={bodyComponents} />
              </div>
            )}

            {blog.faqs?.length > 0 && (
              <section aria-labelledby="faq-h">
                <h2 id="faq-h" className={s.sectionTitle}>Frequently asked questions</h2>
                <div className={s.faq}>
                  {blog.faqs.map((f) => (
                    <details key={f.question}>
                      <summary>{f.question}</summary>
                      <p>{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </div>

      <div className={s.wide}>
        <section className={s.cta} aria-label="Get a quote">
          <h2 className={s.ctaTitle}>{ctaTitle}</h2>
          <p className={s.ctaText}>{ctaText}</p>
          <div className={s.ctaRow}>
            <Link href={ctaHref} className={s.btn}>{blog.ctaButtonLabel || 'Get a free quote'}</Link>
            <a href="https://wa.me/254721410517" className={s.btnGhost}>Chat on WhatsApp</a>
          </div>
        </section>
      </div>

      {(services.length > 0 || posts.length > 0) && (
        <div className={s.wrap}>
          <h2 className={s.sectionTitle} style={{ marginTop: 24 }}>Keep reading</h2>
          <div className={s.related}>
            {services.map((x) => (
              <Link key={x.key} href={x.href} className={s.relCard}>
                <span className={s.relKind}>Service</span>
                <p className={s.relTitle}>{x.name}</p>
              </Link>
            ))}
            {posts.map((b) => (
              <Link key={b.slug} href={`/blog/${b.slug}`} className={s.relCard}>
                <span className={s.relKind}>Article</span>
                <p className={s.relTitle}>{b.blogTitle.trim()}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {blog.sources?.length > 0 && (
        <div className={s.wrap}>
          <p className={s.sources}>
            Sources:{' '}
            {blog.sources.map((x, i) => (
              <span key={x.url}>
                {i > 0 && ' · '}
                <a href={x.url} rel="noopener noreferrer" target="_blank">{x.label || x.url}</a>
              </span>
            ))}
          </p>
        </div>
      )}
      <div className={s.end} />
    </div>
  )
}
