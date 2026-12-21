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
  assert.equal(validateFeedback({ satisfaction: "Great", referral: "5" }).ok, false)
  assert.equal(validateFeedback({ satisfaction: "Neutral", referral: "11" }).ok, false)
  assert.equal(validateFeedback({ satisfaction: "Neutral", referral: "0" }).ok, false)
  assert.equal(validateFeedback({ satisfaction: "Neutral", referral: "7", comment: "see http://x.co" }).ok, false)
  const ok = validateFeedback({ satisfaction: "Very Unsatisfied", referral: 10, comment: " fine " })
  assert.deepEqual(ok.value, { satisfaction: "Very Unsatisfied", referral: "10", comment: "fine" })
})

test("record uses exact Creator link names; blank comment omitted", () => {
  const rec = buildCreatorRecord({ satisfaction: "Satisfied", referral: "8", comment: "" })
  assert.deepEqual(rec, { data: { How_would_you_rate_our_service: "Satisfied", How_likely_are_you_to_refer_us_to_your_frienfds: "8" } })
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
