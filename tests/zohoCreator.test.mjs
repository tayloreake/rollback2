import test from "node:test"
import assert from "node:assert/strict"

process.env.ZOHO_CREATOR_CLIENT_ID = "id"
process.env.ZOHO_CREATOR_CLIENT_SECRET = "secret"
process.env.ZOHO_CREATOR_REFRESH_TOKEN = "refresh"
process.env.ZOHO_DC = "com"

const { validateFeedback, buildCreatorRecord, submitFeedbackToCreator } = await import("../utils/zohoCreator.js")

const json = (status, body) => ({ ok: status >= 200 && status < 300, status, json: async () => body })
let calls = []
const stub = (creatorReply) => {
  calls = []
  globalThis.fetch = async (url, init = {}) => {
    const u = String(url)
    if (u.includes("/oauth/v2/token")) return json(200, { access_token: "tok" })
    calls.push({ url: u, init, body: JSON.parse(init.body) })
    return creatorReply
  }
}

test("validates against the live form choices", () => {
  assert.equal(validateFeedback({ token: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", satisfaction: "Great", referral: "5" }).ok, false)
  assert.equal(validateFeedback({ token: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", satisfaction: "Neutral", referral: "11" }).ok, false)
  assert.equal(validateFeedback({ token: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", satisfaction: "Neutral", referral: "0" }).ok, false)
  assert.equal(validateFeedback({ token: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", satisfaction: "Neutral", referral: "7", comment: "see http://x.co" }).ok, false)
  const ok = validateFeedback({ token: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", satisfaction: "Very Unsatisfied", referral: 10, comment: " fine " })
  assert.deepEqual(ok.value, { satisfaction: "Very Unsatisfied", referral: "10", comment: "fine", token: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" })
})

test("record uses exact Creator link names; blank comment omitted", () => {
  const rec = buildCreatorRecord({ satisfaction: "Satisfied", referral: "8", comment: "", token: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" })
  assert.deepEqual(rec, { data: { Feedback_token: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", How_would_you_rate_our_service: "Satisfied", How_likely_are_you_to_refer_us_to_your_frienfds: "8" } })
  const withC = buildCreatorRecord({ satisfaction: "Satisfied", referral: "8", comment: "ok" })
  assert.equal(withC.data.Any_comment_to_help_us_improve_your_experience, "ok")
})

test("posts to the Creator form endpoint and needs code 3000 + ID", async () => {
  stub(json(200, { code: 3000, data: { ID: "123" } }))
  const r = await submitFeedbackToCreator({ satisfaction: "Satisfied", referral: "8", comment: "" })
  assert.deepEqual(r, { ok: true, id: "123" })
  assert.equal(calls[0].url, "https://www.zohoapis.com/creator/v2.1/data/taylorsolutions/operations-apps/form/Client_Feedback_Client_facing")
  assert.equal(calls[0].init.method, "POST")
})

test("HTTP 200 without code 3000/ID is a failure", async () => {
  stub(json(200, { code: 3002, message: "bad" }))
  assert.equal((await submitFeedbackToCreator({ satisfaction: "Satisfied", referral: "8", comment: "" })).ok, false)
  stub(json(200, { code: 3000, data: {} }))
  assert.equal((await submitFeedbackToCreator({ satisfaction: "Satisfied", referral: "8", comment: "" })).ok, false)
})

test("accepts the batch-shaped response too", async () => {
  stub(json(200, { code: 3000, result: [{ code: 3000, data: { ID: "9" } }] }))
  assert.deepEqual(await submitFeedbackToCreator({ satisfaction: "Satisfied", referral: "8", comment: "" }), { ok: true, id: "9" })
})

test("token is mandatory and shape-checked", () => {
  const base = { satisfaction: "Neutral", referral: "5" }
  assert.equal(validateFeedback(base).ok, false)
  assert.equal(validateFeedback({ ...base, token: "short" }).ok, false)
  assert.equal(validateFeedback({ ...base, token: "z".repeat(64) }).ok, false)
})

test("Creator 'Invalid feedback link' maps to invalid_link", async () => {
  stub(json(200, { code: 3001, error: [{ task: "alert", alert_message: ["Invalid feedback link. Please contact us for assistance."] }] }))
  const r = await submitFeedbackToCreator({ satisfaction: "Satisfied", referral: "8", comment: "", token: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" })
  assert.deepEqual(r, { ok: false, error: "invalid_link" })
  assert.equal(calls[0].body.data.Feedback_token, "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa")
})
