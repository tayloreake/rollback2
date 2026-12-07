import { seoImageFields, isNewDoc } from "./seo-image.js"

// Only Studio administrators may touch canonical URL, noindex and published slugs.
const notAdmin = ({ currentUser }) => !(currentUser?.roles || []).some((r) => r.name === "administrator")

// Hard requirements apply to posts created on/after SEO_RULES_START only.
const requiredOnNew = (label) => (Rule) =>
  Rule.custom((value, ctx) => {
    const empty = value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0)
    return empty && isNewDoc(ctx.document) ? `${label} is required for new posts.` : true
  })

const warnIf = (test, msg) => (Rule) => Rule.custom((v) => (test(v) ? msg : true)).warning()

export default {
  name: "blogs",
  title: "Blogs",
  type: "document",
  groups: [
    { name: "content", title: "1. Content", default: true },
    { name: "seo", title: "2. SEO" },
    { name: "answer", title: "3. Answer and FAQs" },
    { name: "images", title: "4. Images" },
    { name: "links", title: "5. Links and sources" },
    { name: "cta", title: "6. Call to action" },
    { name: "editorial", title: "7. Editorial" },
  ],
  fields: [
    // 1. Content (existing field names unchanged)
    { name: "blogTitle", title: "Blog Title", type: "string", group: "content", validation: requiredOnNew("Title") },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "content",
      description:
        "Locked once published. If a URL change is approved, an administrator edits it and lists the old slug under Previous slugs so a 301 is created.",
      options: { source: "blogTitle", maxLength: 96 },
      readOnly: ({ document, currentUser }) => document?.editorialStatus === "published" && notAdmin({ currentUser }),
      validation: requiredOnNew("Slug"),
    },
    { name: "previousSlugs", title: "Previous slugs (301 to this post)", type: "array", of: [{ type: "string" }], group: "content", readOnly: notAdmin },
    { name: "date", title: "Date", type: "datetime", group: "content" },
    {
      name: "blogExcerpt",
      title: "Excerpt",
      type: "text",
      group: "content",
      description: "100 to 400 characters. Shown on cards and used as the fallback meta description.",
      validation: (Rule) => [
        Rule.max(400).warning("Excerpt is over 400 characters."),
        Rule.min(100).warning("Excerpt is under 100 characters."),
      ],
    },
    {
      name: "blogText",
      title: "Blog Text",
      type: "array",
      group: "content",
      of: [{ type: "block" }, { type: "image", options: { hotspot: true }, fields: seoImageFields }],
    },
    { name: "blogCategories", type: "array", group: "content", of: [{ type: "reference", to: [{ type: "categories" }] }] },
    { name: "blogTags", type: "array", group: "content", of: [{ type: "reference", to: [{ type: "tags" }] }] },
    {
      name: "author",
      title: "Author",
      type: "object",
      group: "content",
      fields: [
        { name: "authorName", title: "Author Name", type: "string" },
        { name: "authorImage", title: "Author Image", type: "image" },
      ],
    },

    // 2. SEO
    {
      name: "metaTitle",
      title: "SEO Meta Title (optional, falls back to title)",
      type: "string",
      group: "seo",
      validation: (Rule) => Rule.max(60).warning("Over 60 characters is usually cut off in Google."),
    },
    {
      name: "metaDescription",
      title: "SEO Meta Description (optional, falls back to excerpt)",
      type: "text",
      group: "seo",
      validation: (Rule) => Rule.max(160).warning("Over 160 characters is usually cut off in Google."),
    },
    { name: "primaryKeyword", title: "Primary keyword", type: "string", group: "seo", validation: requiredOnNew("Primary keyword") },
    { name: "secondaryKeywords", title: "Secondary keywords", type: "array", of: [{ type: "string" }], group: "seo" },
    {
      name: "searchIntent",
      title: "Search intent",
      type: "string",
      group: "seo",
      options: {
        list: [
          { title: "Informational (how, what, why)", value: "informational" },
          { title: "Commercial (compare, cost)", value: "commercial" },
          { title: "Transactional (hire, book, quote)", value: "transactional" },
          { title: "Local (near me, in Nairobi)", value: "local" },
        ],
      },
      validation: requiredOnNew("Search intent"),
    },
    { name: "targetLocation", title: "Target location", type: "string", group: "seo", description: "e.g. Nairobi, Karen, Mombasa" },
    {
      name: "canonicalUrl",
      title: "Canonical URL override (administrators only)",
      description: "Leave empty unless this post duplicates another page.",
      type: "url",
      group: "seo",
      readOnly: notAdmin,
    },
    {
      name: "noIndex",
      title: "Hide from search engines (administrators only)",
      type: "boolean",
      group: "seo",
      initialValue: false,
      readOnly: notAdmin,
    },

    // 3. Answer and FAQs
    {
      name: "directAnswer",
      title: "Direct answer (about 40 to 60 words)",
      description: "A direct answer to the post's main question, written so Google and AI assistants can quote it.",
      type: "text",
      rows: 3,
      group: "answer",
      validation: (Rule) => [
        requiredOnNew("Direct answer")(Rule),
        Rule.custom((v) => {
          if (!v) return true
          const n = v.trim().split(/\s+/).length
          return n >= 25 && n <= 90 ? true : `Currently ${n} words. Aim for 40 to 60.`
        }).warning(),
      ],
    },
    { name: "keyTakeaways", title: "Key takeaways", type: "array", of: [{ type: "string" }], group: "answer" },
    {
      name: "faqs",
      title: "FAQs",
      type: "array",
      group: "answer",
      of: [
        {
          type: "object",
          name: "faqItem",
          fields: [
            { name: "question", type: "string", validation: (Rule) => Rule.required() },
            { name: "answer", type: "text", rows: 3, validation: (Rule) => Rule.required() },
          ],
          preview: { select: { title: "question" } },
        },
      ],
    },

    // 4. Images
    { name: "blogImage", title: "Blog Image", type: "image", group: "images", options: { hotspot: true }, fields: seoImageFields },
    {
      name: "ogImage",
      title: "Social Share Image (optional, falls back to main image)",
      type: "image",
      group: "images",
      options: { hotspot: true },
      fields: seoImageFields,
    },

    // 5. Links and sources
    {
      name: "relatedServices",
      title: "Related services",
      description: "2-3 services. Pick from the fixed list and add one line on why it is relevant.",
      type: "array",
      group: "links",
      of: [
        {
          type: "object",
          name: "relatedService",
          fields: [
            {
              name: "service",
              title: "Service",
              type: "string",
              options: {
                list: [
                  { title: "Household and long distance moves", value: "home" },
                  { title: "Office moves", value: "office" },
                  { title: "Corporate staff relocation", value: "corporate" },
                  { title: "International moves", value: "intl" },
                  { title: "Warehousing and storage", value: "storage" },
                  { title: "Special services", value: "special" },
                ],
              },
              validation: (Rule) => Rule.required(),
            },
            { name: "reason", title: "Why it is relevant (one line)", type: "string" },
          ],
          preview: { select: { title: "service", subtitle: "reason" } },
        },
        // Legacy references stay readable until migrated by scripts/migrate-related-services.mjs
        { type: "reference", to: [{ type: "service" }] },
      ],
      validation: (Rule) => [
        Rule.custom((v) => (!v || v.length === 0 ? "No related service linked. Add 2-3." : true)).warning(),
        Rule.custom((v) => {
          const keys = (v || []).map((i) => i.service || i._ref)
          return new Set(keys).size === keys.length ? true : "Each service can be added once."
        }),
      ],
    },
    {
      name: "relatedBlogs",
      title: "Related posts",
      type: "array",
      group: "links",
      of: [{ type: "reference", to: [{ type: "blogs" }] }],
      validation: warnIf((v) => !v || v.length < 2, "Link at least 2 related posts."),
    },
    {
      name: "sources",
      title: "Sources",
      type: "array",
      group: "links",
      of: [
        {
          type: "object",
          name: "source",
          fields: [
            { name: "label", type: "string" },
            { name: "url", type: "url" },
          ],
          preview: { select: { title: "label", subtitle: "url" } },
        },
      ],
    },

    // 6. CTA
    { name: "ctaHeading", title: "CTA heading", type: "string", group: "cta" },
    { name: "ctaText", title: "CTA text", type: "text", rows: 2, group: "cta" },
    { name: "ctaButtonLabel", title: "CTA button label", type: "string", group: "cta" },
    { name: "ctaButtonUrl", title: "CTA button URL", type: "string", group: "cta", description: "A path such as /quote, or a full URL." },

    // 7. Editorial
    {
      name: "editorialStatus",
      title: "Editorial status",
      type: "string",
      group: "editorial",
      options: {
        list: [
          { title: "Draft", value: "draft" },
          { title: "In review", value: "review" },
          { title: "Published", value: "published" },
        ],
        layout: "radio",
      },
    },
    { name: "reviewedBy", title: "Reviewed by", type: "string", group: "editorial" },
    {
      name: "lastUpdated",
      title: "Last updated",
      type: "datetime",
      group: "editorial",
      validation: warnIf((v) => v && (Date.now() - new Date(v).getTime()) / 2592000000 > 12, "Over 12 months old. Review and refresh."),
    },
  ],
  preview: { select: { title: "blogTitle", subtitle: "editorialStatus", media: "blogImage" } },
}
