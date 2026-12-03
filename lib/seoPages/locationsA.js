import { loc } from './buildLocation'

export const locationsA = [
  loc({
    slug: 'nairobi',
    name: 'Nairobi',
    blurb: 'Taylor Movers Kenya is based in Nairobi and has moved homes and offices across the city since 2008.',
    intro: [
      'Our office is on Ngong Road and our warehouse is off Mombasa Road, so trucks start from inside the city, not from out of town.',
      'Nairobi moves differ a lot by neighbourhood, so we ask where you are moving from and to before quoting.',
    ],
    character: [
      'Nairobi mixes high-rise apartments, gated estates and older bungalows with narrow access roads. A move across town can be a short drive that takes much longer in traffic, so start times matter.',
      'Moves that begin early in the morning usually avoid the worst traffic on Ngong Road, Mombasa Road and Thika Road.',
    ],
    access: [
      'Apartment blocks often limit moving hours and require a move-in note from the caretaker.',
      'Gated estates may ask for the crew’s names and the truck registration at the gate.',
      'Weekday traffic affects arrival time, so we plan the route and a buffer.',
      'Storage: we have warehouse space off Mombasa Road if your dates do not line up.',
    ],
    nearby: ['Westlands', 'Kilimani', 'Karen', 'Lavington', 'Runda', 'Ruaka', 'Syokimau', 'Ngong', 'Rongai'],
    faqs: [
      { q: 'Where is Taylor Movers based in Nairobi?', a: 'Our office is at Nazarene Complex Suite 1, Central Church of the Nazarene, Ngong Road. The warehouse is at Emerald Business Park, Kutch Road, off Mombasa Road.' },
      { q: 'Do you move within Nairobi on weekends?', a: 'Yes, if your building or estate allows weekend moves. Confirm the rules with your caretaker or management office.' },
      { q: 'Can you store my items between moves?', a: 'Yes. See our storage page for details.' },
    ],
  }),
  loc({
    slug: 'westlands',
    name: 'Westlands',
    blurb: 'Apartment, office and retail moves in Westlands, planned around lifts, loading bays and busy roads.',
    intro: [
      'Westlands is dense: towers, offices, restaurants and shops sit close together, and the roads around them are busy for most of the day.',
      'That makes the loading point and the timing the two biggest planning questions.',
    ],
    character: [
      'Most Westlands moves are from apartments and offices. Many buildings have a single service lift and a booking system for it, and some limit moves to certain hours.',
      'Office moves usually happen at night or on weekends to avoid disrupting other tenants and to avoid road congestion.',
    ],
    access: [
      'Book the service lift or loading bay early, since several tenants can be moving at once.',
      'Roads around Waiyaki Way, Mpaka Road and Parklands Road get congested; we schedule arrival and a buffer.',
      'Basement or tight parking may call for a smaller vehicle with a shuttle to the main truck.',
      'Office moves: confirm after-hours access and security sign-in with building management.',
    ],
    nearby: ['Parklands', 'Kangemi', 'Lavington', 'Kilimani', 'Runda'],
    faqs: [
      { q: 'Can you move an office in Westlands after hours?', a: 'Yes. Evening and weekend office moves are common. Check access and sign-in rules with building management.' },
      { q: 'What if my building has only one lift?', a: 'Tell us at quote time. We schedule around the booking and, if needed, use stairs for some items.' },
    ],
  }),
  loc({
    slug: 'karen',
    name: 'Karen',
    blurb: 'House moves in Karen: larger homes, long driveways and gated estates, with crews sized for the volume.',
    intro: [
      'Karen is a low-density suburb of larger houses on big plots, many inside gated communities.',
      'Moves here are usually bigger in volume than apartment moves, and the planning is about crew size and the time it takes to carry a lot of furniture, not stairs.',
    ],
    character: [
      'Homes often include outdoor furniture, garden equipment, and more rooms and storage than a typical apartment. We plan packing time for garages, sheds and outbuildings.',
      'Some access roads inside estates are unpaved or narrow, which affects the choice of vehicle.',
    ],
    access: [
      'Gated estates may require advance notice and vehicle details at the gate.',
      'Wet-season conditions on murram roads can slow a heavy truck; tell us if your road is rough.',
      'Larger homes need a bigger crew and often a full day, sometimes more.',
      'Pets and livestock: see our pet relocation service if you are moving animals.',
    ],
    nearby: ['Langata', 'Ngong', 'Rongai', 'Lavington'],
    faqs: [
      { q: 'How long does a Karen house move take?', a: 'Larger homes often take a full day. We estimate after you tell us the number of rooms, outbuildings and large items.' },
      { q: 'Can you move outdoor furniture and garden items?', a: 'Yes. Include them in the inventory so we can plan space and crew.' },
    ],
  }),
]

export const locationsA2 = [
  loc({
    slug: 'kilimani',
    name: 'Kilimani',
    blurb: 'Apartment-block moves in Kilimani, with lift, stairwell and parking planning before the crew arrives.',
    intro: [
      'Kilimani is mostly apartment blocks, many of them mid-rise, on streets with limited parking.',
      'The loading point is usually the hardest part of the move, so we sort it out first.',
    ],
    character: [
      'Blocks here vary: newer ones have lifts and basement parking, older ones rely on stairs. Both kinds can have strict caretaker rules about when you can move.',
      'Because streets are narrow and lined with parked cars, the truck sometimes cannot stop at the entrance.',
    ],
    access: [
      'Ask your caretaker about permitted moving hours and any deposit.',
      'If the truck cannot park at the gate, we use a smaller vehicle to shuttle to it.',
      'Older blocks without lifts need more carriers for upper floors.',
      'Dismantle large furniture before the move where stairwells are narrow.',
    ],
    nearby: ['Kileleshwa', 'Lavington', 'Hurlingham', 'Westlands'],
    faqs: [
      { q: 'Do you move me out of a Kilimani apartment with no lift?', a: 'Yes. Tell us the floor so we can send enough crew for the stairs.' },
      { q: 'Can the truck park outside my block?', a: 'That depends on the street. We will ask and plan a shuttle if needed.' },
    ],
  }),
  loc({
    slug: 'lavington',
    name: 'Lavington',
    blurb: 'House and apartment moves in Lavington: mixed property types, gated compounds and careful handling of larger furniture.',
    intro: [
      'Lavington has a mix of standalone houses, townhouses and newer apartment developments, often behind gates.',
      'We plan according to which type you have, because the crew and the vehicle differ between them.',
    ],
    character: [
      'Standalone houses tend to have more furniture and storage, while townhouses often have narrower staircases. Newer apartment blocks come with their own moving rules and lift bookings.',
    ],
    access: [
      'Gated compounds need notice for vehicles and crew at the entrance.',
      'Townhouses with internal stairs may need furniture taken apart before moving.',
      'Quiet residential streets often restrict where a large truck can stop.',
      'Apartment developments usually need a lift booking and a move-in slip.',
    ],
    nearby: ['Kilimani', 'Kileleshwa', 'Westlands', 'Karen'],
    faqs: [
      { q: 'Do you handle townhouse moves with narrow stairs?', a: 'Yes. We dismantle and wrap larger pieces and plan the carry route in advance.' },
      { q: 'Can you pack my whole house in Lavington?', a: 'Yes. See our packing services for options.' },
    ],
  }),
  loc({
    slug: 'runda',
    name: 'Runda',
    blurb: 'Moves for Runda homes: large houses, high-value furniture and gated-estate access arranged in advance.',
    intro: [
      'Runda is a gated, low-density residential area of large homes. Moves are about volume, security procedures at the gate and careful handling of valuable items.',
    ],
    character: [
      'Expect many rooms, a mix of heavy and delicate furniture, and sometimes art, pianos or safes. We can bring in specialist handling for these items and treat them as separate line items in the plan.',
    ],
    access: [
      'Estate security may need crew names, ID and truck details before arrival; send us your estate’s requirements.',
      'Long driveways and private roads suit a larger crew rather than a larger truck.',
      'Specialist items: see our art and antiques, piano and safe-moving pages.',
      'Allow a full day or more for a large home.',
    ],
    nearby: ['Gigiri', 'Ruaka', 'Kiambu', 'Westlands'],
    faqs: [
      { q: 'Do you move pianos and safes from Runda homes?', a: 'Yes. Mention them in your quote request so we can plan the right equipment.' },
      { q: 'What does the gate need from you?', a: 'Each estate differs. Ask your management office, then send us the list so we arrive prepared.' },
    ],
  }),
]
