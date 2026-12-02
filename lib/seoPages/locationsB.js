import { loc } from './buildLocation'

export const locationsB = [
  loc({
    slug: 'kiambu',
    name: 'Kiambu',
    blurb: 'Moves to and from Kiambu town and the surrounding estates, planned around the commute roads out of Nairobi.',
    intro: [
      'Kiambu sits on the northern edge of Nairobi, and many clients move between a Nairobi apartment and a bigger house here as their family grows.',
    ],
    character: [
      'Typical Kiambu moves are from Nairobi apartments to standalone homes with more storage and a garden. These have bigger volumes than the starting flat, so tell us what you will buy before the move too.',
    ],
    access: [
      'The roads in and out of Nairobi from the north are busy in the morning and evening; we schedule outside peak windows where possible.',
      'Some residential roads are unpaved or steep; tell us if yours is.',
      'Estates may restrict move times, so confirm with management.',
      'Storage in Nairobi can bridge the gap if your new home is not ready.',
    ],
    nearby: ['Ruaka', 'Runda', 'Thika', 'Westlands'],
    faqs: [
      { q: 'Do you move from Nairobi to Kiambu in one day?', a: 'Most moves between Nairobi and Kiambu are completed in one day, depending on volume and traffic.' },
      { q: 'Can you store things while my Kiambu house is finished?', a: 'Yes. We have warehouse storage in Nairobi.' },
    ],
  }),
  loc({
    slug: 'thika',
    name: 'Thika',
    blurb: 'Moves between Thika and Nairobi along Thika Road, for homes, shops and small businesses.',
    intro: [
      'Thika is roughly 45 kilometres from Nairobi on the Thika Superhighway, so a move there is a day job that depends on traffic at both ends.',
    ],
    character: [
      'Clients here are often moving for work, school or a business, in either direction. Shops and small offices are common as well as homes.',
    ],
    access: [
      'Plan around peak traffic on Thika Road, particularly at the Nairobi end.',
      'Shop and market-area loading is easier early in the morning.',
      'Gated estates and apartments in Thika may have their own rules; check with management.',
      'Tell us if the pickup has stairs or a narrow lane.',
    ],
    distance: ['Thika is a medium-distance move, so we plan a full day rather than a short local trip.'],
    nearby: ['Juja', 'Ruiru', 'Kiambu', 'Ruaka'],
    faqs: [
      { q: 'Can you move my shop stock to Thika?', a: 'Yes. Share a list and boxed quantities so we can plan the truck and crew.' },
      { q: 'How long does a Nairobi to Thika move take?', a: 'The drive is usually within an hour or two, but loading and offloading take most of the day, and traffic can change the schedule.' },
    ],
  }),
  loc({
    slug: 'ruaka',
    name: 'Ruaka',
    blurb: 'Apartment and maisonette moves in Ruaka, a fast-growing residential area off Limuru Road.',
    intro: [
      'Ruaka has many new apartment blocks and maisonettes, with a lot of people moving in and out of rental units.',
    ],
    character: [
      'Because many developments are new, access roads and parking can still be under construction. Lifts may not yet be installed in some blocks, and some roads can be rough after rain.',
    ],
    access: [
      'Confirm the exact access road and whether a truck can reach the entrance.',
      'Check whether the building has a working lift, and the floor you are on.',
      'Limuru Road traffic is heavy at peak hours; we plan around it.',
      'Maisonettes often have internal stairs, which affects how furniture is carried.',
    ],
    nearby: ['Kiambu', 'Runda', 'Westlands', 'Gigiri'],
    faqs: [
      { q: 'Can a truck reach my Ruaka building?', a: 'Tell us the estate and road, and we will check beforehand. If not, we shuttle from the main road with a smaller vehicle.' },
      { q: 'Do you move tenants leaving a new development?', a: 'Yes. Share the building’s move-out rules so we can arrive at the right time.' },
    ],
  }),
  loc({
    slug: 'syokimau',
    name: 'Syokimau',
    blurb: 'Moves in Syokimau, close to our Mombasa Road warehouse, for homes, apartments and storage.',
    intro: [
      'Syokimau is off Mombasa Road, and our warehouse is also off Mombasa Road, so this is one of the closer areas we serve.',
    ],
    character: [
      'Most clients here live in gated estates and apartments along the Mombasa Road corridor and commute into the city. Many use our storage while moving between homes.',
    ],
    access: [
      'Mombasa Road is heavily used by trucks; we plan around peak hours.',
      'Estates may need advance notice for move-in or move-out.',
      'Storage pickup and delivery is easier from here because of the nearby warehouse.',
      'Some estate roads are unpaved; tell us if yours is.',
    ],
    nearby: ['Athi River', 'Embakasi', 'Nairobi South'],
    faqs: [
      { q: 'Do you have storage near Syokimau?', a: 'Our warehouse is at Emerald Business Park, Kutch Road, off Mombasa Road.' },
      { q: 'Can you move me from Syokimau to Mombasa?', a: 'Yes. See our Mombasa page for long-distance moves.' },
    ],
  }),
  loc({
    slug: 'ngong',
    name: 'Ngong',
    blurb: 'Moves to and from Ngong town and the surrounding estates, a short run from our Ngong Road office.',
    intro: [
      'Ngong is on the same road as our Nairobi office, and many clients here are moving into larger homes with a plot.',
    ],
    character: [
      'Homes range from apartments to homes on larger plots, many of them outside Nairobi’s core. Roads inside some estates are unpaved, and weather matters for vehicle choice.',
    ],
    access: [
      'Ngong Road is congested at peak hours; early starts are usually smoother.',
      'Murram roads can be slow for a heavy truck in the wet season.',
      'Hilly plots may need extra carriers from the road to the house.',
      'Tell us the nearest landmark, because addresses are often described by landmarks, not street numbers.',
    ],
    nearby: ['Karen', 'Rongai', 'Langata', 'Kiserian'],
    faqs: [
      { q: 'Can you find my house if I only have a landmark?', a: 'Yes. Share a pin on WhatsApp so the crew can navigate.' },
      { q: 'Do you move farm or plot items too?', a: 'We move household and general goods. Tell us what you have and we will say if it is suitable.' },
    ],
  }),
  loc({
    slug: 'rongai',
    name: 'Rongai',
    blurb: 'Rongai moves, both into and out of the town and nearby estates, for rentals and family homes.',
    intro: [
      'Rongai is a large residential town south-west of Nairobi where many families rent or build, and a lot of moves are rentals changing hands.',
    ],
    character: [
      'Access varies a lot between estates. Some have paved roads and others do not, and some plots have steep or narrow approach paths.',
    ],
    access: [
      'Send a pin so the crew can reach the exact plot.',
      'Rain affects unpaved roads; plan an alternative date if the weather is bad.',
      'Rental moves often have strict handover times; share them in the quote request.',
      'Bigger loads may need a larger vehicle staged on the main road.',
    ],
    nearby: ['Ngong', 'Karen', 'Langata', 'Kiserian'],
    faqs: [
      { q: 'Can you move me out of a rental on the handover date?', a: 'Yes, if you give us the date and time early. Include it in the quote request.' },
      { q: 'What if my road is too rough for the truck?', a: 'We stage the truck on the main road and shuttle with a smaller vehicle.' },
    ],
  }),
]
