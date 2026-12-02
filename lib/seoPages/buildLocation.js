// Shared builder for location pages. Everything unique to an area (character,
// access notes, nearby places, local questions) is passed in per location; only
// the generic move steps and the closing FAQ are shared.
const nairobiSteps = (name) => [
  { title: 'Tell us the addresses', text: `Send the pickup and drop-off, floors, and whether ${name} access has a gate, a lift or stairs.` },
  { title: 'We confirm access and timing', text: 'We check estate or building move rules and agree an arrival window.' },
  { title: 'Pack, load and protect', text: 'Furniture is wrapped, loaded in order, and floors and corridors are protected.' },
  { title: 'Offload and place', text: 'Items go to the right room and furniture is reassembled where needed.' },
]

const upcountrySteps = (name) => [
  { title: 'Share the inventory', text: `Tell us what is moving to or from ${name} and the exact pickup and drop-off.` },
  { title: 'Choose the service', text: 'A dedicated truck is for one client. A shared load suits smaller moves and takes the same road with other clients.' },
  { title: 'Load in Nairobi or at your door', text: 'Items are wrapped, loaded and tied down for the highway.' },
  { title: 'Delivery and offload', text: 'The crew offloads, places items and removes wrapping at the destination.' },
]

export const loc = ({
  slug,
  name,
  blurb,
  kind = 'nairobi',
  character,
  access,
  nearby,
  faqs,
  intro,
  distance,
}) => ({
  slug,
  name: `Movers in ${name}`,
  area: name,
  blurb,
  metaTitle: `Movers in ${name}, Kenya | Taylor Movers Kenya`,
  metaDescription: `${blurb} Free quote from Taylor Movers Kenya, moving homes and offices since 2008. Call 0721 410 517.`,
  h1: `Movers in ${name}`,
  directAnswer: blurb,
  intro,
  sections: [
    { heading: `Moving in ${name}: what to expect`, body: character },
    { heading: `Access and planning notes for ${name}`, bullets: access },
    ...(distance ? [{ heading: 'Distance and travel', body: distance }] : []),
    ...(nearby && nearby.length
      ? [{ heading: 'Nearby areas we also move', body: [`If you are moving around ${name}, we also serve ${nearby.join(', ')}.`] }]
      : []),
  ],
  steps: kind === 'nairobi' ? nairobiSteps(name) : upcountrySteps(name),
  faqs: [
    ...faqs,
    { q: `How do I get a quote for a move in ${name}?`, a: 'Use the quote form, call 0721 410 517 or message us on WhatsApp. Send the addresses, floors, the large items and your date, and we reply with a written quote.' },
  ],
  related: [
    { label: 'All areas we serve', href: '/movers' },
    { label: 'House moving', href: '/services/home' },
    { label: 'Office relocation', href: '/services/office' },
    { label: 'Packing services', href: '/services/packing-services' },
  ],
})
