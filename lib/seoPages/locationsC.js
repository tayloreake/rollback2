import { loc } from './buildLocation'

export const locationsC = [
  loc({
    slug: 'mombasa',
    name: 'Mombasa',
    kind: 'upcountry',
    blurb: 'Long-distance moves between Nairobi and Mombasa, for households, offices and relocations to the coast.',
    intro: [
      'Mombasa is the most common long-distance destination from Nairobi, roughly 480 kilometres by road along the Mombasa highway.',
      'Whether you are moving for a job, a school year or retirement at the coast, the move is a full-day drive, so loading and securing the load properly matters.',
    ],
    character: [
      'The coast is hot and humid, which affects wooden furniture, leather and electronics. We wrap items, and advise leaving electronics to settle before switching them on after a humid journey.',
      'Island and older-town addresses, such as parts of Mombasa Island, can have narrow streets and limited parking; tell us the exact address.',
    ],
    access: [
      'Choose a dedicated truck for a whole home or a shared load for a smaller move.',
      'Share the delivery address and any building rules for the Mombasa end.',
      'Allow for the highway journey in the schedule, plus unloading time on arrival.',
      'International shipping through Mombasa port is a different service: see our international moving page.',
    ],
    distance: ['The road trip is long, so the crew and the truck depart early. Delivery is typically the same or the next day, depending on loading time and the route.'],
    nearby: ['Nyali', 'Bamburi', 'Diani', 'Kilifi'],
    faqs: [
      { q: 'How long does a Nairobi to Mombasa move take?', a: 'Plan a full day on the road plus loading and offloading. We give you the schedule when we confirm the quote.' },
      { q: 'Can you move me from Mombasa back to Nairobi?', a: 'Yes. Moves run in both directions.' },
      { q: 'Do you offer a shared load to Mombasa?', a: 'Where a suitable consolidated trip is available. Ask for it in the quote request.' },
    ],
  }),
  loc({
    slug: 'kisumu',
    name: 'Kisumu',
    kind: 'upcountry',
    blurb: 'Moves between Nairobi and Kisumu on the western highway, for homes, offices and shops.',
    intro: [
      'Kisumu is roughly 350 kilometres west of Nairobi. A move there is a long day on the road, usually via Naivasha, Nakuru and Kericho.',
    ],
    character: [
      'Clients move for work with government, NGOs, the university and local businesses, and for family reasons. Both homes and small offices are common.',
    ],
    access: [
      'Tell us the delivery area in Kisumu and whether the building has stairs or a lift.',
      'Allow for rain and road works on the highway.',
      'Share the contact of someone at the destination who can receive the truck.',
      'Fragile items should be listed in advance so we can pack them for a longer journey.',
    ],
    distance: ['A Nairobi to Kisumu journey normally takes a full day by road, so offloading is often the next morning.'],
    nearby: ['Kakamega', 'Kisii', 'Bondo', 'Siaya'],
    faqs: [
      { q: 'Do you send a truck from Nairobi to Kisumu?', a: 'Yes. We load in Nairobi and deliver to your address in Kisumu.' },
      { q: 'Can you collect from Kisumu and move to Nairobi?', a: 'Yes. Moves run both ways.' },
    ],
  }),
  loc({
    slug: 'nakuru',
    name: 'Nakuru',
    kind: 'upcountry',
    blurb: 'Nairobi to Nakuru and Nakuru to Nairobi moves, a manageable one-day journey on the Rift Valley highway.',
    intro: [
      'Nakuru is about 160 kilometres north-west of Nairobi, which makes it one of the most practical long-distance moves from the capital.',
    ],
    character: [
      'Many moves are families and professionals relocating for a job, to a first home, or to be closer to family. The climb through the escarpment and weather can affect travel times.',
    ],
    access: [
      'Plan an early departure so loading and offloading happen in daylight.',
      'Provide the Nakuru address and landmark, and a contact at the destination.',
      'Fragile and tall items are strapped and braced for the escarpment road.',
      'Storage in Nairobi can cover gaps between lease dates.',
    ],
    distance: ['A single-day move is practical for most home sizes.'],
    nearby: ['Naivasha', 'Gilgil', 'Njoro', 'Molo'],
    faqs: [
      { q: 'Can a Nairobi to Nakuru move be done in one day?', a: 'For most homes, yes. Larger homes may spill into the next morning.' },
      { q: 'Do you move offices in Nakuru?', a: 'Yes. Share the layout and inventory.' },
    ],
  }),
  loc({
    slug: 'eldoret',
    name: 'Eldoret',
    kind: 'upcountry',
    blurb: 'Moves between Nairobi and Eldoret for families, businesses and institutions, with a planned long-haul schedule.',
    intro: [
      'Eldoret is roughly 310 kilometres from Nairobi. Moves here involve a long drive via Nakuru and the Eldoret highway.',
    ],
    character: [
      'People move to Eldoret for farming, education, athletics, healthcare and business. Loads include household goods, and sometimes equipment and stock.',
    ],
    access: [
      'Tell us the delivery address and whether the road to it is paved.',
      'Heavy rain can slow the final approach; plan with a buffer.',
      'Give the destination contact name and number.',
      'For business moves, list shelving, stock and equipment separately.',
    ],
    distance: ['A full day is needed for the road, so offloading is generally the next morning.'],
    nearby: ['Iten', 'Kitale', 'Turbo', 'Kapsabet'],
    faqs: [
      { q: 'Do you move businesses to Eldoret?', a: 'Yes, including shops and offices. List the stock and equipment in the quote request.' },
      { q: 'Can you collect from Eldoret and deliver in Nairobi?', a: 'Yes. Moves run both ways.' },
    ],
  }),
]
