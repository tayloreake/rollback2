// Shared SEO image definition. Spread into any image field so alt text, caption,
// description and the decorative toggle behave identically everywhere.
//
// Used as a helper, not a named type, on purpose: existing documents store
// `_type: "image"` inside arrays, and renaming the member type would make
// Studio flag every existing item as invalid.
//
// Validation is deliberately gentle: alt text is a hard requirement only for
// documents created on/after SEO_RULES_START. Older documents get warnings.

export const SEO_RULES_START = "2026-12-02T00:00:00Z"

export const isNewDoc = (doc) => !!doc?._createdAt && doc._createdAt >= SEO_RULES_START

const decorative = (parent) => parent?.decorative === true

export const seoImageFields = [
  {
    name: "decorative",
    title: "Decorative image (no alt text needed)",
    description: "Tick only for purely visual images such as dividers or backgrounds. Screen readers will skip it.",
    type: "boolean",
    initialValue: false,
  },
  {
    name: "alt",
    title: "Alt text",
    description:
      "Describe what is in the photo in one sentence. Example: Movers loading a sofa into a Taylor Movers truck, Nairobi. Max 125 characters.",
    type: "string",
    hidden: ({ parent }) => decorative(parent),
    validation: (Rule) => [
      Rule.max(125).warning("Keep alt text under 125 characters."),
      Rule.custom((value, ctx) => {
        if (decorative(ctx.parent) || value) return true
        return isNewDoc(ctx.document) ? "Alt text is required (or tick Decorative)." : true
      }).error(),
      Rule.custom((value, ctx) => {
        if (decorative(ctx.parent) || value) return true
        return "Alt text is missing."
      }).warning(),
    ],
  },
  {
    name: "caption",
    title: "Caption (shown under the photo)",
    type: "string",
    hidden: ({ parent }) => decorative(parent),
    validation: (Rule) => Rule.max(200).warning("Captions over 200 characters are hard to read."),
  },
  {
    name: "description",
    title: "Longer description (optional)",
    description: "Used for structured data and AI search. Who, what, where, when. Do not invent details.",
    type: "text",
    rows: 2,
    hidden: ({ parent }) => decorative(parent),
  },
]

export const seoImage = (extra = {}) => ({
  type: "image",
  options: { hotspot: true },
  fields: seoImageFields,
  ...extra,
})
