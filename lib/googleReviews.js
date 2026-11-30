import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_PROFILE_URL,
} from './siteStats'

// Server-side only. Never import from client components.
// In-memory cache: one Places call per process per 24h, so ISR revalidation
// cannot multiply API cost. On failure we serve the last good value.
const TTL_MS = 24 * 60 * 60 * 1000
let cache = null // { at, data }

const FALLBACK = {
  rating: GOOGLE_RATING,
  count: GOOGLE_REVIEW_COUNT,
  url: GOOGLE_PROFILE_URL,
  reviews: [],
  live: false,
}

export async function getGoogleReviews() {
  const key = process.env.GOOGLE_PLACES_API_KEY
  const placeId = process.env.GOOGLE_PLACE_ID
  if (cache && Date.now() - cache.at < TTL_MS) return cache.data
  if (!key || !placeId) return cache?.data || FALLBACK

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
      },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error(`Places API ${res.status}`)
    const d = await res.json()
    if (typeof d.rating !== 'number' || typeof d.userRatingCount !== 'number') {
      throw new Error('Places API: unexpected payload')
    }
    const data = {
      rating: d.rating,
      count: d.userRatingCount,
      url: d.googleMapsUri || GOOGLE_PROFILE_URL,
      reviews: (d.reviews || []).map((r) => ({
        author: r.authorAttribution?.displayName || 'Google user',
        authorUrl: r.authorAttribution?.uri || null,
        photo: r.authorAttribution?.photoUri || null,
        rating: r.rating,
        when: r.relativePublishTimeDescription || '',
        text: r.text?.text || r.originalText?.text || '',
      })).filter((r) => r.text)
        // Best first: highest rating, then most detailed. Text is never altered.
        .sort((a, b) => (b.rating - a.rating) || (b.text.length - a.text.length)),
      live: true,
    }
    cache = { at: Date.now(), data }
    return data
  } catch (e) {
    console.error('[googleReviews]', e.message)
    return cache?.data || FALLBACK
  }
}
