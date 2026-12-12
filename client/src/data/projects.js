export const projects = [
  {
    slug: 'restaurant-ordering-site',
    title: 'Restaurant ordering site',
    client: 'Sample hospitality brand',
    type: 'Local business',
    category: 'Web apps',
    summary: 'A faster menu and ordering flow for a neighbourhood restaurant.',
    result: 'Sample result: +31% orders',
    metric: 31,
    stack: ['React', 'Express', 'SQLite'],
    accent: 'amber',
    problem: 'The old menu was slow on mobile and buried the ordering action below too much copy.',
    solution: 'We simplified the menu, made the order path thumb-friendly, and documented the content system for the team.',
    outcome: 'Sample outcome: the new path gives visitors a clearer route from menu to checkout.',
    quote: 'Sample quote pending client approval.',
    before: 'Dense menu, delayed decision',
    after: 'Clear menu, confident order',
    resultCards: [
      ['+31%', 'Sample orders'],
      ['1.9s', 'Sample load time'],
      ['96', 'Sample accessibility']
    ]
  },
  {
    slug: 'clinic-booking-portal',
    title: 'Clinic booking portal',
    client: 'Sample healthcare team',
    type: 'Sample client',
    category: 'Web apps',
    summary: 'A calm appointment flow for a growing clinic.',
    result: 'Sample result: +40% calls',
    metric: 40,
    stack: ['React', 'Node', 'Cloudflare'],
    accent: 'teal',
    problem: 'Patients could not quickly see the next available appointment or understand what happened after booking.',
    solution: 'We introduced a simple calendar, clear appointment states and a lightweight SMS-ready handoff.',
    outcome: 'Sample outcome: more people reach a useful confirmation without calling twice.',
    quote: 'Sample quote pending client approval.',
    before: 'Unclear appointment path',
    after: 'Visible next step',
    resultCards: [
      ['+40%', 'Sample calls'],
      ['2.2s', 'Sample load time'],
      ['94', 'Sample accessibility']
    ]
  },
  {
    slug: 'fashion-store',
    title: 'Fashion store',
    client: 'Sample apparel brand',
    type: 'Sample client',
    category: 'E-commerce',
    summary: 'A sharper storefront with less friction at checkout.',
    result: 'Sample result: 1.9s LCP',
    metric: 19,
    stack: ['React', 'Stripe', 'Cloudflare'],
    accent: 'bronze',
    problem: 'The catalogue looked good but the mobile shopping path asked for too much effort before checkout.',
    solution: 'We tightened product hierarchy, improved filtering and kept the checkout decision close to the product.',
    outcome: 'Sample outcome: a more focused storefront that makes browsing feel lighter.',
    quote: 'Sample quote pending client approval.',
    before: 'Browse, hesitate, leave',
    after: 'Browse, trust, buy',
    resultCards: [
      ['1.9s', 'Sample LCP'],
      ['+22%', 'Sample checkout'],
      ['98', 'Sample accessibility']
    ]
  },
  {
    slug: 'real-estate-platform',
    title: 'Real estate platform',
    client: 'Sample property group',
    type: 'Sample client',
    category: 'Web apps',
    summary: 'A listing experience that helps buyers compare with confidence.',
    result: 'Sample result: +38% enquiries',
    metric: 38,
    stack: ['React', 'SQLite', 'Cloudflare'],
    accent: 'teal',
    problem: 'Listings were rich in detail but hard to scan, especially on smaller screens.',
    solution: 'We designed an editorial listing grid with saved comparisons and an enquiry path that stays visible.',
    outcome: 'Sample outcome: visitors can understand a property before asking a question.',
    quote: 'Sample quote pending client approval.',
    before: 'Information without hierarchy',
    after: 'Detail with direction',
    resultCards: [
      ['+38%', 'Sample enquiries'],
      ['1.8s', 'Sample load time'],
      ['97', 'Sample accessibility']
    ]
  },
  {
    slug: 'salon-website',
    title: 'Salon website',
    client: 'Sample local business',
    type: 'Sample client',
    category: 'Local business',
    summary: 'A service-led site that makes booking feel immediate.',
    result: 'Sample result: +22% bookings',
    metric: 22,
    stack: ['React', 'Express', 'Cloudflare'],
    accent: 'amber',
    problem: 'Services, prices and booking information were spread across too many pages.',
    solution: 'We turned the site into a single calm journey with visual service groupings and clear booking prompts.',
    outcome: 'Sample outcome: less searching and more confident booking intent.',
    quote: 'Sample quote pending client approval.',
    before: 'Scattered service list',
    after: 'A clear first step',
    resultCards: [
      ['+22%', 'Sample bookings'],
      ['2.1s', 'Sample load time'],
      ['95', 'Sample accessibility']
    ]
  },
  {
    slug: 'restaurant-menu',
    title: 'Restaurant menu',
    client: 'Sample food brand',
    type: 'Sample client',
    category: 'UI/UX',
    summary: 'A quick menu experience built for QR scans and busy tables.',
    result: 'Sample result: +31% orders',
    metric: 31,
    stack: ['React', 'Contentful', 'Cloudflare'],
    accent: 'bronze',
    problem: 'The QR menu was technically responsive but felt slow and hard to navigate.',
    solution: 'We prioritised categories, dietary clarity and a sticky order action for the moments that matter.',
    outcome: 'Sample outcome: the menu becomes part of the service, not a separate obstacle.',
    quote: 'Sample quote pending client approval.',
    before: 'Long scroll, low confidence',
    after: 'Fast scan, easy choice',
    resultCards: [
      ['+31%', 'Sample orders'],
      ['1.6s', 'Sample load time'],
      ['98', 'Sample accessibility']
    ]
  }
];

export const projectCategories = ['All', 'Web apps', 'E-commerce', 'Brand', 'UI/UX', 'Local business'];
