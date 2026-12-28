// Copy for the 3 themed ad landing pages. Each page feeds the same iClosed
// application and 25-minute discovery call.

export type ThemeKey = 'hoa' | 'install' | 'audit'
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
  ['Apply', 'Answer a few questions about your brand and pick a time.'],
  ['25-minute call', 'Jon and Dan learn where Amazon hurts. You grant view-only access to Seller Central.'],
  ['Profit Audit in 48 hours', 'Profit by product from your own reports, with fixes ranked by what each is worth. A $2,500 audit.', 'Free'],
  ['45-minute review', 'We walk you through the findings and the 30/60/90-day plan.', 'Free'],
  ['Your call', 'Work with us, or keep the audit and run it with your own team.'],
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

export const FLEX: [lead: string, rest: string][] = [
  ['You can leave any month.', 'No term to serve out.'],
  ['So can we.', 'If we stop believing we can make a big difference to your business, we say so.'],
  ['You keep everything.', 'The campaigns, listings and data live in your own accounts.'],
]

export const VERSUS: string[][] = [
  ['', 'Typical agency', 'OBG'],
  ['Contract', '6 to 12 months, with a notice period', 'Month to month from day 1. Either side can end it.'],
  ['How they are paid', 'A percentage of your ad spend', 'Built around your contribution profit above an agreed baseline'],
  ['Who does the work', 'An account manager with 40+ brands', '2 senior operators and in-house specialists. 2 new brands a month.'],
  ['Where the work lives', "Sometimes in the agency's accounts", 'In your Seller Central and ad accounts. You keep all of it.'],
  ['What gets reported', 'Impressions, clicks and ACOS', 'Profit by product, twice a week'],
]

export const HIRE_VS: string[][] = [
  ['', 'Junior hire', 'Experienced hire', 'OBG'],
  ['Cost per year', 'About $80K plus benefits', '$100K+ plus benefits', 'Less than 1 experienced hire'],
  ['Who you get', '1 person, learning on your account', '1 person', '2 senior operators plus specialists'],
  ['Ads and creative, catalog, logistics, strategy', 'Whatever 1 person can reach', 'Whatever 1 person can reach', 'A specialist for each'],
  ['If they quit', 'You start over', 'You start over', 'The team and the playbook stay'],
  ['Time to a plan', 'After hiring and ramp-up', 'After hiring and ramp-up', '48 hours after your first call'],
  ['Commitment', 'Salary, benefits, severance', 'Salary, benefits, severance', 'Month to month'],
]

export const OWNS: [title: string, body: string][] = [
  ['Ads and creative', 'A breakeven ACOS for each product from your real margins, and the images and video that earn the click.'],
  ['Catalog', 'Titles, images, keyword fields and A+ Content checked against the products that outrank you.'],
  ['Logistics', 'Days of cover sized per product, so stock never costs you search placement.'],
  ['Strategy', 'Which products to push, fix or cut, decided from what each one earns after every fee.'],
]

export const PHASES: [title: string, body: string][] = [
  ['Days 1 to 30: fix', 'Stop the losses. Campaigns to breakeven, listings rebuilt, inventory orders placed.'],
  ['Days 31 to 60: grow and train', 'Win the search terms you can win. Your team starts working from our SOPs.'],
  ['Days 61 to 90: install', 'SOPs and Claude skills handed over. Your team runs them with us watching.'],
]

export const AFTER_90: [title: string, body: string][] = [
  ['We keep running it', 'Same team, still month to month.'],
  ['Done-with-you', 'Your team runs it. We review, advise and keep the skills current.'],
  ['Hybrid', 'Split the work between your team and ours.'],
]

export const CALL_GETS = [
  'Your Amazon profit, product by product',
  'Every fix ranked by dollars per month',
  'A 30/60/90-day plan, walked through on a review call',
  'A $2,500 audit, yours to keep for $0, whether or not we work together',
]

export const CAPACITY = 'We only onboard 2 new brands per month, to ensure quality of service and team sanity.'

const NO_CONTRACT =
  'No. It is month to month from day 1. You can end it for any reason, and if we stop believing we can make a big difference, we will tell you.'

const Q = {
  who: [
    'Who is this for?',
    'US consumer brands doing $250K+ a year across all channels, with 10 to 100 SKUs and their own Seller Central account. We do not work with resellers or pre-launch brands.',
  ],
  work: [
    'Who works on my account?',
    'Jon and Dan lead the strategy, with OBG specialists in ads and creative, catalog and logistics. Every action is taken by an OBG employee. Nothing is outsourced.',
  ],
  pay: [
    'How are you paid?',
    'Our fees are built around contribution profit above the baseline we set together at the start. We are not paid a percentage of your ad spend.',
  ],
  lock: [
    'Is there a contract or a minimum term?',
    'No. It is month to month from day 1, with no 3-month commitment. You can end it for any reason. If we stop believing we can make a big difference to your business, we will tell you.',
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
    'Month to month from day 1. Fees built around your profit, not your ad spend. Senior operators on your account, not an account manager with 40 other brands. All work happens in your own accounts, so you keep everything.',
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
  /** Headline options as [headline, subheadline]. `pick` is the one live on the page. */
  headlines: [string, string][]
  pick: number
  bullets: string[]
  proof: ProofKey[]
  foundersTitle: string
  faq: QA[]
}

export const THEMES: Record<ThemeKey, Theme> = {
  hoa: {
    path: '/lp/head-of-amazon-v2',
    eyebrow: 'Fractional Head of Amazon',
    metaTitle: 'Your Fractional Head of Amazon',
    metaDescription:
      '2 senior Amazon operators and the specialists behind them, for less than 1 experienced hire. Month to month. Starts with a free Profit Audit.',
    headlines: [
      [
        'Amazon is a 4-person job. Get the whole team for less than 1 experienced hire.',
        'A junior Amazon manager costs about $80K a year. An experienced one costs $100K+, and still cannot cover ads and creative, catalog, logistics and strategy alone. OBG gives you 2 senior operators and the specialists behind them.',
      ],
      [
        'Stop asking one $80K hire to do 4 jobs on Amazon',
        'Ads and creative, catalog, logistics and strategy each need a specialist. OBG gives you all 4, led by 2 senior operators, for less than 1 experienced hire.',
      ],
      [
        'Get a Head of Amazon and the team behind them, without the $100K+ hire',
        '2 senior operators set your Amazon strategy. Specialists in ads and creative, catalog and logistics do the work inside your Seller Central account.',
      ],
      [
        '$80K buys a junior Amazon manager. The same budget buys our senior team.',
        'Jon and Dan have managed $450M+ in Amazon revenue. They lead your channel, with specialists in ads and creative, catalog and logistics behind them.',
      ],
    ],
    pick: 0,
    bullets: [
      '2 senior operators who set your Amazon strategy',
      'Specialists in ads and creative, catalog and logistics included',
      'Measured on contribution profit, reported twice a week',
      'Month to month. No long-term contract.',
    ],
    proof: ['numnum', 'defense', 'neutralyze'],
    foundersTitle: 'The 2 people who run your channel',
    faq: [
      Q.agency,
      Q.work,
      Q.pay,
      [
        'Why not just hire in-house?',
        'You can, once Amazon is big enough to justify several roles. Until then, 1 person rarely covers ads and creative, catalog, logistics and strategy well, and the knowledge leaves when they do.',
      ],
      Q.lock,
      Q.keep,
      Q.who,
      Q.two,
    ],
  },
  install: {
    path: '/lp/90-day-install-v2',
    eyebrow: 'The 90-Day Install',
    metaTitle: 'The 90-Day Install',
    metaDescription:
      'We fix your Amazon channel, train your team and install the AI systems we run it with, in 90 days. Month to month, no 3-month contract.',
    headlines: [
      [
        'We fix your Amazon channel, train your team, and install the AI systems we run it with. In 90 days.',
        'Our operators do the fixes inside your account. Then we train your team on our SOPs and hand over the Claude skills we use every week. It is a 90-day plan, billed month to month, with no 3-month contract.',
      ],
      [
        'In 90 days: your Amazon profit leaks fixed, your team trained, and our AI systems running in your business',
        'It starts with a free Profit Audit that shows where your profit goes, product by product. Then our operators fix it, train your team and hand over the systems. Month to month, no 3-month contract.',
      ],
      [
        "Get an Amazon team's fixes, training and AI systems installed in your business in 90 days",
        'Senior operators fix the account. Your team learns our SOPs. You keep the Claude skills we use to run Amazon every week. Month to month, no 3-month contract.',
      ],
      [
        '90 days with our Amazon team. Then your team runs it, with our SOPs and AI systems.',
        'We fix what is costing you profit, train your people, and leave behind the playbook and the Claude skills we work from. Month to month, no 3-month contract.',
      ],
    ],
    pick: 0,
    bullets: [
      'Fixed: the profit leaks your audit finds, by our operators',
      'Trained: your team, on the SOPs we run every week',
      'Installed: the Claude skills behind our weekly checks',
      'A 90-day plan, not a 90-day contract. Month to month.',
    ],
    proof: ['pet', 'cocktail', 'defense'],
    foundersTitle: 'The 2 people who lead your install',
    faq: [
      [
        'What do we get before paying anything?',
        'The Profit Audit: your Amazon profit by product and the fixes ranked by what each is worth per month. It is a $2,500 audit, free for brands that qualify, and you keep it.',
      ],
      [
        'Does AI run our account?',
        'No. OBG operators do the work. The Claude skills run recurring checks faster, and a person reviews every one.',
      ],
      [
        'Are we locked in for 90 days?',
        'No. 90 days is the length of the plan, not a contract. It is month to month from day 1. You can end it for any reason, and if we stop believing we can make a big difference, we will tell you.',
      ],
      [
        'Is 90 days enough?',
        "It is enough to work the audit's plan in order of profit impact. One pet supplement brand saw net profit up 44% in the first 30 days.",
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
    path: '/lp/profit-audit-v2',
    eyebrow: 'The Profit Audit',
    metaTitle: 'The Amazon Profit Audit',
    metaDescription:
      'See what each Amazon product really earns after fees, ads, returns and product cost, 48 hours after a 25-minute call. Free for brands that qualify.',
    headlines: [
      [
        'This brand sold $835K on Amazon and kept 9%. Find out what you keep.',
        'Fees, ads and returns took the rest, and 3 best sellers were losing money. Your Profit Audit shows profit by product and what each fix is worth. Ready 48 hours after a 25-minute call. Free for brands that qualify.',
      ],
      [
        'Your Amazon sales are up. Do you know which products are losing money?',
        'Your Profit Audit rebuilds profit product by product from your own reports, then ranks the fixes by what each is worth per month. Ready 48 hours after a 25-minute call. Free for brands that qualify.',
      ],
      [
        'Amazon took 50 cents of every dollar this brand sold. See where yours goes in 48 hours.',
        'Your Profit Audit shows what each product really earns after fees, ads, returns and product cost. Free for brands that qualify. You keep it either way.',
      ],
      [
        'Every month without these numbers, your best sellers may be losing money',
        'In one audit, 3 best sellers took 90% of ad spend and lost money. Your Profit Audit shows profit by product, 48 hours after a 25-minute call. Free for brands that qualify.',
      ],
    ],
    pick: 0,
    bullets: [
      'Profit by product, after every fee, ad and return',
      'Fixes ranked by dollars per month',
      'Yours to keep, whether or not we work together',
    ],
    proof: ['pet', 'cocktail', 'numnum'],
    foundersTitle: 'The 2 people who build your audit',
    faq: [
      [
        'Why is it free?',
        'The audit is priced at $2,500. We waive it for brands that qualify, because it is how we decide whether we can grow your brand and how you judge our work before paying for any. If either side says no, you keep the audit.',
      ],
      [
        'Is it safe to give you access?',
        "Access is view-only through Amazon's own user permissions. We cannot change anything, we never see bank or tax settings, and you can remove us in 1 click.",
      ],
      Q.link,
      [
        'How much of our time does it take?',
        'About 35 minutes before the audit: a 25-minute call and about 10 minutes to grant access. Then a 45-minute review call.',
      ],
      Q.who,
      ['What if we do not hire you?', 'You keep the audit and can remove our access the same day.'],
      ['If we do work together, is there a contract?', NO_CONTRACT],
      Q.two,
    ],
  },
}
