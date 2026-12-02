// Single source of truth for proof numbers used across taylorea.com.
// Update here only. Confirmed by the business owner 30 Nov 2026.
export const FOUNDED_YEAR = 2008

// Moves completed ("42,000+"). Confirmed by Mr Mugambi (Taylor Movers), 30 Nov 2026. Update when revised.
export const MOVES_COMPLETED = 42000

// Google Business Profile snapshot, verified 30 Nov 2026 (4.9, 4,187 reviews).
// Live values are fetched by lib/googleReviews.js where a page can use them.
// Distinct countries outside Kenya with a completed (Move Done) deal in Zoho CRM, May 2025 - 30 Nov 2026: 15.
// Lower bound: the CRM does not cover earlier years. Re-run the CRM count before changing.
export const DESTINATION_COUNTRIES = 15

export const GOOGLE_RATING = 4.9
export const GOOGLE_REVIEW_COUNT = 4187
export const GOOGLE_REVIEW_COUNT_LABEL = '4,000+' // floor; always true while count >= 4,000
export const GOOGLE_PROFILE_URL = 'https://maps.google.com/?cid=742867633681316425'

export const yearsInBusiness = (now = new Date()) => now.getFullYear() - FOUNDED_YEAR
export const movesLabel = () => `${MOVES_COMPLETED.toLocaleString('en-US')}+`
