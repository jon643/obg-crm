// Copy for the 3 audit-first duplicates of the themed ad landing pages
// (/lp/*). Same angles as components/themed, with the free audit as the offer.
// Contract length, audit timing and minimum revenue live in facts.ts.
import { AUDIT_TIME, MIN_REVENUE, TERMS, type ThemeKey } from './facts'

export type { ThemeKey }
export type QA = [question: string, answer: string]

export const STATS: [value: string, label: string][] = [
  ['$450M+', 'Amazon revenue managed'],
  ['500+', 'brands managed'],
  ['25+ years', 'combined Amazon experience'],
  ['100%', 'in-house team'],
]

export const LOGOS = [
  'num-num',
  'neutralyze',
  'core-fiber',
  'gold-collagen',
  'irn-bru',
  'wavian',
  'original-grain',
  'popflex',
  'sgt-knots',
  'theralast',
  'stacked-skincare',
]

export const PROOF = {
  numnum: ['30x', 'NumNum Baby', '$100K to $3M a year on Amazon in 18 months, then an 8-figure exit.'],
  defense: ['3.4x', 'Self-defense product brand', 'Contribution profit up 3.4x, from $230K to $780K, over 2.5 years.'],
  neutralyze: ['0 to 7 figures', 'Neutralyze, our own brand', 'Built from launch to 7 figures in its first year.'],
  cocktail: ['2x', 'Cocktail mixer brand', 'Revenue doubled year over year with ads under 4% of sales.'],
  pet: ['+44%', 'Pet supplement brand', 'Net profit up 44% in 30 days, with ad spend cut 40%.'],
} as const
export type ProofKey = keyof typeof PROOF

export const STEPS: [title: string, body: string, tag?: string][] = [
  ['Pick a time', 'Answer a few questions about your brand and choose a slot.'],
  [
    '25-minute intro call',
    'You tell Jon and Dan what is bugging you most about Amazon. We confirm you qualify and you grant view-only access.',
  ],
  [
    `Your OBG360™ Amazon Channel Audit in ${AUDIT_TIME}`,
    'All 10 sections, from your own reports, with fixes ranked by what each is worth. A $2,500 audit.',
    'Free',
  ],
  ['45-minute walkthrough', 'We take you through the findings and the 90-day plan.', 'Free'],
  ['You decide who does it', 'Run the plan with your own team, or have us run it. The audit is yours either way.'],
]

export const TESTIMONIALS: [quote: string, name: string, role: string][] = [
  [
    "OBG literally 30X'd our Amazon sales in less than 18 months - from $100K to $3M per year. This growth enabled us to scale into retail and ultimately exit the business.",
    'Doug Gonterman',
    'Founder, NumNum Baby',
  ],
  [
    'We were leaving so much potential on the table. OBG reoptimized our listings, restructured PPC, and implemented strategies that increased our contribution margin.',
    'Lynn Cartwright',
    'N.A. Business Director, Minerva Research Labs',
  ],
]

export const ACCESS: [lead: string, rest: string][] = [
  ['View-only.', 'We cannot change a bid, a price or a listing.'],
  ['No financial access.', 'Bank, tax and payment settings stay closed to us.'],
  ['No password sharing.', 'You invite us as a user. Your login stays yours.'],
  ['No account linking.', 'This does not create a related-account association.'],
  ['Remove us in 1 click.', 'It takes effect immediately.'],
]

/** The "Contract" row is added per page, from TERMS. */
export const VERSUS: string[][] = [
  ['', 'Typical agency', 'OBG'],
  [
    'Who does the work',
    'An account manager with 40+ brands',
    '2 senior operators and in-house specialists. 2 new brands a month.',
  ],
  [
    'Where the work lives',
    "Sometimes in the agency's accounts",
    'In your Seller Central and ad accounts. You keep all of it.',
  ],
  ['What gets reported', 'Impressions, clicks and ACOS', 'Profit by product, twice a week'],
]

export const HIRE_VS: string[][] = [
  ['', 'Junior hire', 'Experienced hire', 'OBG'],
  ['Cost per year', 'About $80K plus benefits', '$100K+ plus benefits', 'Less than 1 experienced hire'],
  ['Who you get', '1 person, learning on your account', '1 person', '2 senior operators plus specialists'],
  [
    'Ads and creative, catalog, logistics, strategy',
    'Whatever 1 person can reach',
    'Whatever 1 person can reach',
    'A specialist for each',
  ],
  ['If they quit', 'You start over', 'You start over', 'The team and the playbook stay'],
  ['Time to a plan', 'After hiring and ramp-up', 'After hiring and ramp-up', `${AUDIT_TIME}, in your free audit`],
  ['Commitment', 'Salary, benefits, severance', 'Salary, benefits, severance', 'Month to month'],
]

export const OWNS: [title: string, body: string][] = [
  [
    'Ads and creative',
    'A breakeven ACOS for each product from your real margins, and the images and video that earn the click.',
  ],
  ['Catalog', 'Titles, images, keyword fields and A+ Content checked against the products that outrank you.'],
  ['Logistics', 'Days of cover sized per product, so stock never costs you search placement.'],
  ['Strategy', 'Which products to push, fix or cut, decided from what each one earns after every fee.'],
]

/** What happens on the Profit Audit page's offer: the audit is step 1, our team fixing it is step 2. */
export const FIND_FIX: [title: string, body: string][] = [
  [
    'Find it',
    'Your free audit shows profit by product, the ads that lose money, and every fix ranked by what it is worth.',
  ],
  [
    'Fix it',
    'Our operators do the work in your account. Campaigns go to breakeven, listings get rebuilt, inventory orders get placed.',
  ],
  ['Run it for profit', 'We own the channel month to month and report profit by product twice a week.'],
]

export const PHASES: [title: string, body: string][] = [
  ['Days 1 to 30: fix', 'Stop the losses. Campaigns to breakeven, listings rebuilt, inventory orders placed.'],
  ['Days 31 to 60: grow and train', 'Win the search terms you can win. Your team starts working from our SOPs.'],
  ['Days 61 to 90: install', 'SOPs and Claude skills handed over. Your team runs them with us watching.'],
]

/**
 * The Claude skills handed over in the 90-Day Install: the five areas OBG runs
 * for brands, in Jon's words, plus the audit. Say what each area takes off the
 * brand's team. Do not promise exact skills or a number of them.
 */
export const SKILLS: [title: string, body: string][] = [
  [
    'Listing optimization',
    "Takes on the keyword research and the drafting: titles, bullets, descriptions and backend keywords, written to Amazon's current rules.",
  ],
  [
    'Image optimization',
    'Works out what each product image and A+ section has to say, and checks the full set before it goes live.',
  ],
  [
    'Catalog management',
    'Prepares new listings, variations and the upload files Amazon needs, and catches listing errors before they cost you sales.',
  ],
  [
    'Pay per click',
    'Finds the ad spend that loses money and the search terms that deserve more, and plans campaigns for each launch.',
  ],
  [
    'Logistics and operations',
    'Works out what to reorder and when, and flags products about to run out or sitting in storage too long.',
  ],
  ['Plus the audit itself', 'The same 10-section audit you start with, so your team can run it again.'],
]

export const AFTER_90: [title: string, body: string][] = [
  ['We keep running it', 'Same team, month to month.'],
  ['Done-with-you', 'Your team runs it. We review, advise and keep the skills current.'],
  ['Hybrid', 'Split the work between your team and ours.'],
]

export const AUDIT_GETS = [
  'Your Amazon profit, product by product',
  'The searches you can win, and the ads that lose money',
  'Every fix ranked by dollars per month',
  'A 90-day plan, walked through with Jon and Dan',
  'Yours to keep for $0, whether or not we work together',
]

export const CAPACITY = 'We only onboard 2 new brands per month, to ensure quality of service and team sanity.'

const Q = {
  free: [
    'Why is the audit free?',
    'It is a $2,500 audit, free for brands that qualify. It is how we decide whether we can grow your brand, and how you judge our work before you decide anything. If either side says no, you keep the audit.',
  ],
  who: [
    'Which brands qualify for the free audit?',
    `US consumer brands doing ${MIN_REVENUE}+ a year across all channels, with 10 to 100 SKUs and their own Seller Central account. We do not work with resellers or pre-launch brands.`,
  ],
  work: [
    'Who works on my account?',
    'Jon and Dan lead the strategy, with OBG specialists in ads and creative, catalog and logistics. Every action is taken by an OBG employee. Nothing is outsourced.',
  ],
  keep: [
    'What do we keep if we stop?',
    'Everything. The work happens in your own Seller Central and ad accounts, so the campaigns, listings and data stay with you.',
  ],
  two: [
    'Why only 2 new brands a month?',
    'Onboarding is hands-on and led by Jon and Dan. 2 a month keeps the quality of service high and the team sane.',
  ],
  agency: [
    'How is this different from our last agency?',
    `You see the work before you decide anything: the audit comes first and it is free. Month to month from day 1. Senior operators on your account, not an account manager with 40 other brands. All work happens in your own accounts, so you keep everything.`,
  ],
  link: [
    'Will this link our Amazon account to yours?',
    "No. You add us through Amazon's user permissions for service providers. It does not create a related-account association, and you can remove us at any time.",
  ],
} satisfies Record<string, QA>

export interface Theme {
  path: string
  eyebrow: string
  metaTitle: string
  metaDescription: string
  headline: string
  sub: string
  /** The audit promise, right under the subheadline. */
  offer: [lead: string, rest: string]
  auditTitle: string
  bullets: string[]
  proof: ProofKey[]
  foundersTitle: string
  faq: QA[]
}

export const THEMES: Record<ThemeKey, Theme> = {
  hoa: {
    path: '/lp/head-of-amazon',
    eyebrow: 'Fractional Head of Amazon',
    metaTitle: 'Your Fractional Head of Amazon',
    metaDescription: `2 senior Amazon operators and the specialists behind them, for less than 1 experienced hire. Start with a 25-minute call and a free OBG360™ Amazon Channel Audit. ${TERMS.hoa.meta}`,
    headline: 'Amazon is a 4-person job. Get the whole team for less than 1 experienced hire.',
    sub: 'A junior Amazon manager costs about $80K a year. An experienced one costs $100K+, and still cannot cover ads and creative, catalog, logistics and strategy alone. OBG gives you 2 senior operators and the specialists behind them.',
    offer: [
      'It starts with a 25-minute call and your free OBG360™ Amazon Channel Audit.',
      'See what that team finds in your account first: 10 sections from your own data, with every fix ranked by what it is worth. Specific enough to run without us.',
    ],
    auditTitle: 'See the work before you hire anyone',
    bullets: [
      '2 senior operators who set your Amazon strategy',
      'Specialists in ads and creative, catalog and logistics included',
      'Measured on contribution profit, reported twice a week',
      TERMS.hoa.bullet,
    ],
    proof: ['numnum', 'defense', 'neutralyze'],
    foundersTitle: 'The 2 people who run your channel',
    faq: [
      Q.free,
      Q.agency,
      Q.work,
      [
        'Why not just hire in-house?',
        'You can, once Amazon is big enough to justify several roles. Until then, 1 person rarely covers ads and creative, catalog, logistics and strategy well, and the knowledge leaves when they do.',
      ],
      TERMS.hoa.faq,
      Q.keep,
      Q.who,
      Q.two,
    ],
  },
  install: {
    path: '/lp/90-day-install',
    eyebrow: 'The 90-Day Install',
    metaTitle: 'The 90-Day Install',
    metaDescription: `We fix your Amazon channel, train your team and install the AI systems we run it with, in 90 days. Start with a 25-minute call and a free OBG360™ Amazon Channel Audit. ${TERMS.install.meta}`,
    headline: 'We fix your Amazon channel, train your team, and install the AI systems we run it with. In 90 days.',
    sub: `Our operators do the fixes inside your account. Then we train your team on our SOPs and hand over the Claude skills we use every week. It is a 90-day engagement, and everything we build stays with you.`,
    offer: [
      'It starts with a 25-minute call and your free OBG360™ Amazon Channel Audit.',
      'You get 10 sections from your own data and the 90-day plan itself, with every fix ranked by what it is worth. Yours to keep, whatever you decide.',
    ],
    auditTitle: 'Your 90-day plan comes out of this audit',
    bullets: [
      'Fixed: the profit leaks your audit finds, by our operators',
      'Trained: your team, on the SOPs we run every week',
      'Installed: our Claude skills for listings, images, catalog, pay per click, logistics and operations',
      TERMS.install.bullet,
    ],
    proof: ['pet', 'cocktail', 'defense'],
    foundersTitle: 'The 2 people who lead your install',
    faq: [
      [
        'What do we get before we commit to anything?',
        'The full OBG360™ Amazon Channel Audit: 10 sections on your account, profit by product, and the fixes ranked by what each is worth per month. It is a $2,500 audit, free for brands that qualify, and you keep it.',
      ],
      [
        'Does AI run our account?',
        'No. OBG operators do the work. The Claude skills take on the repeat work, and a person reviews every result.',
      ],
      TERMS.install.faq,
      [
        'Is 90 days enough?',
        "It is enough to work the audit's plan in order of profit impact. Most brands see improvement within 60 to 90 days.",
      ],
      ['Do we need Claude?', 'Yes, for the handover. Your team needs Claude to run the skills after day 90.'],
      [
        'What happens on day 91?',
        'The plan is installed and you choose: we keep running the channel, your team runs it with our review, or a hybrid. All 3 are month to month.',
      ],
      Q.keep,
      Q.two,
    ],
  },
  audit: {
    path: '/lp/profit-audit',
    eyebrow: 'Your Fractional Amazon Operator',
    metaTitle: 'Find and Fix Your Amazon Profit Leaks',
    metaDescription: `Our operators find what is costing you profit on Amazon, then fix it in your account. Start with a 25-minute call and a free OBG360™ Amazon Channel Audit. ${TERMS.audit.meta}`,
    headline: 'This brand sold $835K on Amazon and kept 9%. We find where your profit goes, then we fix it.',
    sub: 'Amazon fees, product cost and ads took most of the rest, and 3 best sellers were losing money. Our senior operators and specialists find the same kind of leaks in your account, fix them, and run the channel for profit.',
    offer: [
      'It starts with a 25-minute call and your free OBG360™ Amazon Channel Audit.',
      'You see what each product really earns and what every fix is worth. Then you decide: run the plan with your own team, or have us run it.',
    ],
    auditTitle: 'Step 1 is your free audit. It shows us both what to fix first.',
    bullets: [
      'Found: what each product really earns, after every fee, ad and return',
      'Fixed: by our operators, inside your own account, in order of profit impact',
      'Measured on contribution profit, reported twice a week',
      TERMS.audit.bullet,
    ],
    proof: ['pet', 'cocktail', 'numnum'],
    foundersTitle: 'The 2 people who find the leaks and lead the fixes',
    faq: [
      [
        'What happens on the 25-minute call?',
        'You tell Jon and Dan what is bugging you most about Amazon. We confirm you qualify, and you grant view-only access so your audit can start.',
      ],
      Q.free,
      [
        'What happens after the audit?',
        'We take you through the findings and the 90-day plan on a 45-minute call. Then you decide who does it: your own team, or ours, month to month.',
      ],
      ['How soon will we see results?', 'Most brands see improvement within 60 to 90 days.'],
      Q.agency,
      Q.work,
      [
        'Is it safe to give you access?',
        "Access for the audit is view-only through Amazon's own user permissions. We cannot change anything, we never see bank or tax settings, and you can remove us in 1 click.",
      ],
      Q.link,
      [
        'How much of our time does it take?',
        'About 35 minutes before the audit: a 25-minute call and about 10 minutes to grant access. Then a 45-minute review call.',
      ],
      TERMS.audit.faq,
      Q.keep,
      Q.who,
      Q.two,
    ],
  },
}
