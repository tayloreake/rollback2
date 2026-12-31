import test from "node:test"
import assert from "node:assert/strict"
import { derivePlatform, deriveLeadSource, initAttribution, getFormAttribution } from "../utils/attribution.js"

test("derivePlatform: google click id => Google Ads", () => {
  assert.equal(derivePlatform({ gclid: "abc123" }), "Google Ads")
})

// fbclid is on free posts too: only a paid medium or ad ids make it an ad.
for (const [name, attribution, platform, leadSource] of [
  ["Instagram bio link", { fbclid: "f", utm_source: "instagram", utm_medium: "social", utm_content: "link_in_bio", referrer: "https://l.instagram.com/" }, "Instagram Organic", "Social Media Marketing"],
  ["untagged Facebook post", { fbclid: "f", referrer: "https://m.facebook.com/" }, "Facebook Organic", "Social Media Marketing"],
  ["untagged Instagram post", { fbclid: "f", referrer: "https://l.instagram.com/" }, "Instagram Organic", "Social Media Marketing"],
  ["fbclid with nothing else", { fbclid: "f" }, "Facebook Organic", "Social Media Marketing"],
  ["free post tagged fb", { fbclid: "f", utm_source: "fb", utm_medium: "social" }, "Facebook Organic", "Social Media Marketing"],
  ["free post keeps its label if an ad id arrives later", { fbclid: "f", utm_source: "instagram", utm_medium: "social", campaign_id: "1" }, "Instagram Organic", "Social Media Marketing"],
  ["paid Facebook ad", { fbclid: "f", utm_source: "fb", utm_medium: "paid", campaign_id: "1201" }, "Facebook Ads", "Meta Ads"],
  ["paid Instagram ad", { fbclid: "f", utm_source: "ig", utm_medium: "paid" }, "Instagram Ads", "Meta Ads"],
  ["paid ad without fbclid", { utm_source: "fb", utm_medium: "paid" }, "Facebook Ads", "Meta Ads"],
  ["ad ids but no medium", { fbclid: "f", campaign_id: "1", ad_id: "2" }, "Facebook Ads", "Meta Ads"],
  ["Google click with a leftover fbclid", { fbclid: "f", gclid: "g" }, "Google Ads", "Google Ads"],
  ["other site with a leftover fbclid and email tag", { fbclid: "f", utm_source: "email" }, "Email", "Email"],
]) {
  test(`Meta labels: ${name} => ${platform}`, () => {
    assert.equal(derivePlatform(attribution), platform)
    assert.equal(deriveLeadSource(attribution), leadSource)
  })
}

test("derivePlatform: utm source google + paid medium => Google Ads", () => {
  assert.equal(derivePlatform({ utm_source: "google", utm_medium: "cpc" }), "Google Ads")
})

test("derivePlatform: no params, no referrer => Direct", () => {
  assert.equal(derivePlatform({}), "Direct")
})

test("deriveLeadSource: Google Ads platform", () => {
  assert.equal(deriveLeadSource({ gclid: "abc" }), "Google Ads")
})

test("deriveLeadSource: direct traffic with no referral => Websites", () => {
  assert.equal(deriveLeadSource({}), "Websites")
})

// Minimal browser: one cookie jar, a new URL and referrer per visit.
const jar = new Map()
const visit = (search, referrer = "") => {
  globalThis.window = { location: { search, pathname: "/", host: "www.taylorea.com" } }
  globalThis.document = {
    referrer,
    getElementById: () => null,
    get cookie() { return [...jar].map(([k, v]) => `${k}=${v}`).join("; ") },
    set cookie(c) { const [pair] = c.split(";"); const i = pair.indexOf("="); jar.set(pair.slice(0, i), pair.slice(i + 1)) },
  }
  initAttribution()
  return getFormAttribution()
}

test("latest source moves with each visit while the original source stays", (t) => {
  t.after(() => { delete globalThis.window; delete globalThis.document })
  let a = visit("?utm_source=instagram&utm_medium=social&utm_content=2701-longdist-01&fbclid=f1", "https://l.instagram.com/")
  assert.deepEqual([a.platform, a.latest_source], ["Instagram Organic", "Instagram Organic"])
  a = visit("?utm_source=fb&utm_medium=paid&campaign_id=9&fbclid=f2", "https://l.facebook.com/")
  assert.deepEqual([a.platform, a.latest_source], ["Instagram Organic", "Facebook Ads"])
  assert.equal(a.utm_content, "2701-longdist-01")
  a = visit("")
  assert.deepEqual([a.platform, a.latest_source], ["Instagram Organic", "Facebook Ads"], "a direct visit changes nothing")
  a = visit("", "https://www.taylorea.com/services")
  assert.equal(a.latest_source, "Facebook Ads", "moving around the site changes nothing")
})

test("latest source falls back to Direct when nothing is known", (t) => {
  t.after(() => { delete globalThis.window; delete globalThis.document })
  jar.clear()
  assert.equal(visit("").latest_source, "Direct")
})
