import test from "node:test"
import assert from "node:assert/strict"
import { buildWhatsAppMessage, contextFromPath } from "../utils/whatsappMessage.js"

test("WhatsApp draft is personalized from the move request and includes the CRM reference", () => {
  const message = buildWhatsAppMessage({
    firstName: "Amina",
    lastName: "Kamau",
    email: "amina@example.com",
    phoneNumber: "+254712345678",
    moveType: "Local House Move",
    bedrooms: "2 Bedrooms",
    moveDate: "2099-12-31",
    location: "Westlands",
    destination: "Karen",
  }, "12345678")
  assert.match(message, /Hi Taylor Movers, I'm Amina/)
  assert.match(message, /Local House Move/)
  assert.doesNotMatch(message, /Westlands|Karen/)
  assert.match(message, /2099-12-31/)
  assert.match(message, /2 Bedrooms/)
  assert.match(message, /Ref: WA-12345678$/)
  assert.doesNotMatch(message, /amina@example.com/)
  assert.doesNotMatch(message, /\+254712345678/)
})

test("draft is tailored from the page when only a name and number were given", () => {
  const m = buildWhatsAppMessage({ firstName: "Amina", lastName: "Kamau", context: contextFromPath("/services/office") }, "12345678")
  assert.equal(m, "Hi Taylor Movers, I'm Amina. I'd like a quote for an office move. Ref: WA-12345678")
  assert.match(buildWhatsAppMessage({ lastName: "Wanjiku", context: contextFromPath("/movers/karen") }, "12345678"), /Hi Taylor Movers, I'm Wanjiku\. I'd like a quote for a move in Karen\./)
  assert.match(buildWhatsAppMessage({ firstName: "Amina", context: contextFromPath("/services/same-day-moving") }, "12345678"), /quote for same day moving\./)
  assert.match(buildWhatsAppMessage({ firstName: "Amina", context: contextFromPath("/blog/some-post") }, "12345678"), /quote for my move\./)
  assert.equal(contextFromPath("/"), "")
  assert.equal(contextFromPath("/services/intl?x=1"), "an international move")
})
