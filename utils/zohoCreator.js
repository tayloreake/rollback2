// Server-only writer for the Zoho Creator "Client Feedback (Client facing)" form.
// Creator app: taylorsolutions / operations-apps / Client_Feedback_Client_facing.
// Env: ZOHO_CREATOR_CLIENT_ID, ZOHO_CREATOR_CLIENT_SECRET, ZOHO_CREATOR_REFRESH_TOKEN
// (Self Client, scope ZohoCreator.form.CREATE; the CRM client/token do NOT carry it), optional ZOHO_DC.
// Failures are returned, never thrown. Success needs Creator code 3000 + a record ID.

const DC = {
  com: { accounts: "https://accounts.zoho.com", api: "https://www.zohoapis.com" },
  eu: { accounts: "https://accounts.zoho.eu", api: "https://www.zohoapis.eu" },
  in: { accounts: "https://accounts.zoho.in", api: "https://www.zohoapis.in" },
}
const base = () => DC[process.env.ZOHO_DC] || DC.com

export const CREATOR_FEEDBACK = {
  owner: "taylorsolutions",
  app: "operations-apps",
  form: "Client_Feedback_Client_facing",
}

// Choice values and link names are copied verbatim from the live form metadata.
export const SATISFACTION_CHOICES = ["Very satisfied", "Satisfied", "Neutral", "Unsatisfied", "Very Unsatisfied"]
export const REFERRAL_CHOICES = Array.from({ length: 10 }, (_, i) => String(i + 1))
export const COMMENT_MAX = 2000

export const creatorConfigured = () =>
  Boolean(process.env.ZOHO_CREATOR_CLIENT_ID && process.env.ZOHO_CREATOR_CLIENT_SECRET && process.env.ZOHO_CREATOR_REFRESH_TOKEN)

// The Creator form workflow rejects any submission without the per-job token
// ("Invalid feedback link"), so the token is mandatory and shape-checked here.
export const TOKEN_RE = /^[a-f0-9]{64}$/i

export function validateFeedback(input = {}) {
  const token = String(input.token ?? "").trim()
  if (!TOKEN_RE.test(token)) return { ok: false, error: "This feedback link is invalid or incomplete. Please use the link we sent you." }
  const satisfaction = String(input.satisfaction ?? "")
  const referral = String(input.referral ?? "")
  const comment = String(input.comment ?? "").trim()
  if (!SATISFACTION_CHOICES.includes(satisfaction)) return { ok: false, error: "Please tell us how satisfied you were" }
  if (!REFERRAL_CHOICES.includes(referral)) return { ok: false, error: "Please choose how likely you are to refer us (1-10)" }
  if (comment.length > COMMENT_MAX) return { ok: false, error: `Comment must be ${COMMENT_MAX} characters or fewer` }
  if (/https?:|www\./i.test(comment)) return { ok: false, error: "Links are not allowed in comments" }
  return { ok: true, value: { satisfaction, referral, comment, token } }
}

export function buildCreatorRecord({ satisfaction, referral, comment, token }) {
  const data = {
    Feedback_token: token,
    How_would_you_rate_our_service: satisfaction,
    How_likely_are_you_to_refer_us_to_your_frienfds: referral,
  }
  if (comment) data.Any_comment_to_help_us_improve_your_experience = comment
  return { data }
}

let cachedToken = null
let cachedExp = 0

async function getCreatorToken() {
  if (cachedToken && Date.now() < cachedExp) return cachedToken
  const params = new URLSearchParams({
    refresh_token: process.env.ZOHO_CREATOR_REFRESH_TOKEN,
    client_id: process.env.ZOHO_CREATOR_CLIENT_ID,
    client_secret: process.env.ZOHO_CREATOR_CLIENT_SECRET,
    grant_type: "refresh_token",
  })
  const r = await fetch(`${base().accounts}/oauth/v2/token?${params.toString()}`, { method: "POST" })
  const j = await r.json()
  if (!j?.access_token) throw new Error("Creator token refresh failed")
  cachedToken = j.access_token
  cachedExp = Date.now() + 50 * 60 * 1000
  return cachedToken
}

export async function submitFeedbackToCreator(value) {
  if (!creatorConfigured()) {
    console.error("[zoho-creator] feedback NOT written: missing ZOHO_CREATOR_CLIENT_ID / ZOHO_CREATOR_CLIENT_SECRET / ZOHO_CREATOR_REFRESH_TOKEN")
    return { ok: false, error: "not_configured" }
  }
  try {
    const token = await getCreatorToken()
    const { owner, app, form } = CREATOR_FEEDBACK
    const r = await fetch(`${base().api}/creator/v2.1/data/${owner}/${app}/form/${form}`, {
      method: "POST",
      headers: { Authorization: `Zoho-oauthtoken ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(buildCreatorRecord(value)),
    })
    const j = await r.json().catch(() => ({}))
    // Creator v2.1 answers a single record as {code, data:{ID}} and a batch as
    // {code, result:[{code, data:{ID}}]}; accept both, but require a record ID.
    const row = Array.isArray(j?.result) ? j.result[0] : j
    const id = row?.data?.ID
    if (r.ok && (row?.code ?? j?.code) === 3000 && id) return { ok: true, id: String(id) }
    if (/invalid feedback link/i.test(JSON.stringify(j))) return { ok: false, error: "invalid_link" }
    return { ok: false, error: `creator_http${r.status}_code${j?.code ?? "none"}`, detail: JSON.stringify(j).slice(0, 300) }
  } catch (e) {
    return { ok: false, error: e?.message || "creator_request_failed" }
  }
}

// Start the OAuth refresh early (parallel with reCAPTCHA) so a cold function
// does not pay for it after verification. Never throws.
export function warmCreatorToken() {
  if (!creatorConfigured()) return Promise.resolve(false)
  return getCreatorToken().then(() => true, () => false)
}

// Read-only deployment probe: env present and a token can be minted. Writes nothing.
export async function creatorHealth() {
  if (!creatorConfigured()) return { configured: false, token: false }
  return { configured: true, token: await warmCreatorToken() }
}
