export const categories = ['All', 'Pricing', 'SEO', 'Performance', 'E-commerce', 'Design', 'Case studies'];

export const posts = [
  {
    slug: 'website-cost-guide-pakistan',
    title: 'How much does a business website cost in Pakistan?',
    category: 'Pricing',
    readTime: '8 min read',
    updated: 'December 2026',
    excerpt: 'What changes the quote, what to ask an agency, and how to keep a website budget useful.',
    quickAnswer: 'There is no honest single price. Scope, content, integrations, quality assurance and ongoing support change the quote; compare deliverables, not only a headline number.',
    sections: [
      ['What affects the price', 'A marketing site, a store and a private platform carry different research, content, design, engineering and QA needs. A useful brief narrows the unknowns before anyone promises a number.'],
      ['What to ask an agency', 'Ask which pages, integrations, revisions, accessibility checks, performance checks, ownership terms and post-launch support are included. A clear scope is more valuable than a vague low quote.'],
      ['A sensible checklist', 'Bring your audience, strongest offer, existing brand assets, examples you like, content readiness and a rough business goal to discovery. It makes the first call shorter and the estimate more grounded.']
    ],
    sources: ['V4 Softronic current site: https://portfolio.v4softronic.workers.dev/', 'Nielsen Norman Group: https://www.nngroup.com/articles/website-cost/']
  },
  {
    slug: 'why-websites-are-slow',
    title: 'Why your website is slow and what to fix first',
    category: 'Performance',
    readTime: '6 min read',
    updated: 'December 2026',
    excerpt: 'A practical order of operations for finding the biggest performance wins before adding more tooling.',
    quickAnswer: 'Start with the largest images, render-blocking work, slow server responses and third-party scripts. Measure before and after each change instead of collecting optimisations.',
    sections: [
      ['Start with the request waterfall', 'Look at the first response, the critical CSS and the largest network resources. A slow first response and a huge hero image need different fixes.'],
      ['Images are usually the first conversation', 'Serve the right dimensions, compress responsibly, use modern formats where supported and avoid shipping desktop-sized assets to a phone.'],
      ['Keep the speed budget visible', 'Performance is easier to protect when a page has a small agreed budget for image weight, third-party scripts and interaction delay.']
    ],
    sources: ['web.dev Learn Performance: https://web.dev/learn/performance/', 'MDN Web Performance: https://developer.mozilla.org/en-US/docs/Learn/Performance']
  },
  {
    slug: 'shopify-or-custom-for-small-store',
    title: 'Shopify or custom Next.js for a small store?',
    category: 'E-commerce',
    readTime: '9 min read',
    updated: 'December 2026',
    excerpt: 'A decision guide for choosing less operational weight or more control at the right time.',
    quickAnswer: 'Choose the option that matches your product complexity and team capacity. A hosted storefront is often a calmer start; custom engineering earns its keep when a real constraint cannot be solved by configuration.',
    sections: [
      ['When hosted wins', 'If the store needs standard catalogue, checkout, shipping and content operations, a hosted platform reduces the amount of infrastructure your team owns.'],
      ['When custom wins', 'Custom becomes interesting when the buying journey, content model, catalogue logic or integrations are genuinely specific and worth maintaining.'],
      ['Make the decision reversible', 'Document the essential workflows, keep ownership clear and avoid custom code that only one person understands.']
    ],
    sources: ['Shopify developer documentation: https://shopify.dev/docs', 'Next.js documentation: https://nextjs.org/docs']
  },
  {
    slug: 'local-seo-checklist',
    title: 'Local SEO checklist for restaurants and clinics',
    category: 'SEO',
    readTime: '7 min read',
    updated: 'December 2026',
    excerpt: 'The basics that help a local service be understood by people and search systems.',
    quickAnswer: 'Make your service, location, hours and contact path clear; keep business details consistent; publish useful local content; and measure calls or bookings, not only rankings.',
    sections: [
      ['Make the page answer local intent', 'Put service, area, opening hours, accessibility information and a direct contact action where a visitor can find them without hunting.'],
      ['Keep business details consistent', 'Use the same business name, address, phone and hours wherever your business is represented. Update temporary closures and holiday hours promptly.'],
      ['Build useful proof', 'Helpful FAQs, clear service details and real customer questions are stronger than pages written only to repeat a location name.']
    ],
    sources: ['Google Search Central: https://developers.google.com/search/docs', 'Google Business Profile: https://support.google.com/business/']
  },
  {
    slug: 'pre-launch-qa-checklist',
    title: 'The pre-launch QA checklist we use on every site',
    category: 'Design',
    readTime: '10 min read',
    updated: 'December 2026',
    excerpt: 'A human checklist for links, forms, responsive layouts, accessibility, performance and handover.',
    quickAnswer: 'Launch QA is a repeatable pass across content, interactions, devices, accessibility, security and analytics. Treat it as part of the product, not a last-minute glance.',
    sections: [
      ['Content and navigation', 'Check titles, labels, links, empty states, 404s, form messages and every high-value route on a narrow viewport.'],
      ['Keyboard and accessibility', 'Test focus order, visible focus, headings, form labels, colour contrast, reduced motion and the meaning conveyed by icons or colour.'],
      ['Handover and monitoring', 'Confirm ownership, source access, environment values, backups, analytics choices and the first post-launch monitoring window.']
    ],
    sources: ['WCAG 2.2: https://www.w3.org/TR/WCAG22/', 'web.dev Learn Accessibility: https://web.dev/learn/accessibility/']
  },
  {
    slug: 'choose-register-right-domain',
    title: 'How to choose and register the right domain',
    category: 'Design',
    readTime: '5 min read',
    updated: 'December 2026',
    excerpt: 'A practical way to pick a name people can remember, type and trust.',
    quickAnswer: 'Prefer a name that is easy to say, spell and own. Check the renewal cost, registration rules and who controls the registrar account before you buy.',
    sections: [
      ['Choose for memory', 'Short is helpful, but clarity matters more than cleverness. Say the name aloud, ask someone to type it and look for confusing spelling or punctuation.'],
      ['Check the whole cost', 'A first-year price is not the full decision. Review renewal pricing, privacy options, local registration rules and any premium-domain limits.'],
      ['Keep ownership with the client', 'Register in the client’s account, store recovery details securely and document DNS access. An agency should help, not become the accidental owner.']
    ],
    sources: ['ICANN: https://www.icann.org/resources/pages/registrars/consumers-2013-11-15-en', 'Cloudflare Registrar docs: https://developers.cloudflare.com/registrar/']
  }
];
