const plainText = (value, maxLength = 160) =>
  String(value || "").replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength)

// The reference shown to the client in WhatsApp and stored on the Zoho Lead
// (Description starts with it) must be the same string for easy lookup.
export const formatWaRef = (reference = "") => (/^\d{8}$/.test(String(reference)) ? `WA-${reference}` : "")

const SERVICE_PHRASES = {
  home: "a house move",
  office: "an office move",
  corporate: "a corporate staff relocation",
  intl: "an international move",
  storage: "storage",
  long: "a long-distance move",
  special: "a special-item move",
  "pet-relocation": "a pet relocation",
  "piano-moving": "a piano move",
}

const titleCase = (slug) => slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")

// What the visitor was looking at when they tapped WhatsApp, so the draft can be
// tailored from just a name and number. Returns "" when the page tells us nothing.
export function contextFromPath(path = "") {
  const p = String(path || "").split("?")[0].split("#")[0].toLowerCase()
  let m = p.match(/^\/services\/([a-z0-9-]+)\/?$/)
  if (m) return SERVICE_PHRASES[m[1]] || m[1].replace(/-/g, " ")
  m = p.match(/^\/movers\/([a-z0-9-]+)\/?$/)
  if (m) return `a move in ${titleCase(m[1])}`
  return ""
}

// Keep email and phone out of the wa.me URL; Zoho already stores them.
// The message contains only a short summary and a lookup reference.
export function buildWhatsAppMessage(quote = {}, reference = "") {
  const firstName = plainText(quote.firstName, 80) || plainText(quote.lastName, 80) || ""
  const moveType = plainText(quote.moveType, 100)
  const context = plainText(quote.context, 100)
  const moveDate = plainText(quote.moveDate, 30)
  const bedrooms = plainText(quote.bedrooms, 60)
  const ref = formatWaRef(reference)
  const subject = moveType ? `a ${moveType}` : context || "my move"
  const date = moveDate ? ` around ${moveDate}` : ""
  const size = bedrooms ? ` (${bedrooms})` : ""
  const greeting = firstName ? `Hi Taylor Movers, I'm ${firstName}.` : "Hi Taylor Movers."
  const lookup = ref ? ` Ref: ${ref}` : ""

  return `${greeting} I'd like a quote for ${subject}${date}${size}.${lookup}`
}
