import React from 'react'

const Stars = ({ n = 5 }) => (
  <span aria-label={`${n} out of 5 stars`} className="text-[#FBBC04] tracking-tight">
    {'★'.repeat(Math.round(n))}{'☆'.repeat(5 - Math.round(n))}
  </span>
)

// Google's terms require attribution and unedited review text.
export default function GoogleReviews({ data, limit = 5, showHeader = true }) {
  if (!data || !data.reviews || data.reviews.length === 0) return null
  const reviews = data.reviews.slice(0, limit)
  return (
    <div>
      {showHeader && (
        <p className="mb-6 text-lg text-gray-700">
          <strong className="text-2xl text-[#0B1B33]">{data.rating.toFixed(1)}</strong>{' '}
          <Stars n={data.rating} />{' '}
          from {data.count.toLocaleString('en-US')} reviews on{' '}
          <a href={data.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#FF5000] underline">
            Google
          </a>
        </p>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        {reviews.map((r, i) => (
          <figure key={i} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-2 flex items-center gap-3">
              {r.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={r.photo} alt="" width={36} height={36} loading="lazy" referrerPolicy="no-referrer" className="h-9 w-9 rounded-full" />
              )}
              <div>
                <figcaption className="font-semibold text-[#0B1B33]">
                  {r.authorUrl ? (
                    <a href={r.authorUrl} target="_blank" rel="noopener noreferrer">{r.author}</a>
                  ) : r.author}
                </figcaption>
                <div className="text-xs text-gray-500"><Stars n={r.rating} /> {r.when}</div>
              </div>
            </div>
            <blockquote className="text-sm leading-relaxed text-gray-700">{r.text}</blockquote>
          </figure>
        ))}
      </div>
      <p className="mt-4 text-xs text-gray-500">
        Selected reviews from Google, shown as written. <a href={data.url} target="_blank" rel="noopener noreferrer" className="underline">Read all {data.count.toLocaleString('en-US')} reviews on Google</a>
      </p>
    </div>
  )
}
