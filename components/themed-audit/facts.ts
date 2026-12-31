// Contract length, audit timing and minimum revenue for the audit-first ad
// pages (/lp/*), as Jon set them on Dec 28, 2026. Change them here and every
// page, table and FAQ that mentions them follows.
//
//   Contract         Head of Amazon and Profit Audit: month to month.
//                    90-Day Install (hands over our AI systems): 90-day commitment.
//   Audit timing     1 to 2 weeks
//   Minimum revenue  $500K a year

export type ThemeKey = 'hoa' | 'install' | 'audit'
export type Pair = [lead: string, rest: string]

export const AUDIT_TIME = '1 to 2 weeks'
export const MIN_REVENUE = '$500K'

interface Terms {
  meta: string
  bullet: string
  /** OBG's cell in the "Contract" row of the agency comparison. */
  versusRow: string
  sectionLabel: string
  sectionTitle: string
  sectionLead: string
  flex: Pair[]
  faq: [question: string, answer: string]
}

const KEEP: Pair = ['You keep everything.', 'The campaigns, listings and data live in your own accounts.']

const MONTH_TO_MONTH: Terms = {
  meta: 'Month to month.',
  bullet: 'Month to month if we work together. No long-term contract.',
  versusRow: 'Month to month from day 1. Either side can end it.',
  sectionLabel: 'No lock-in',
  sectionTitle: 'Month to month from day 1',
  sectionLead:
    'A business can change in a month. A retail deal takes the inventory you planned for Amazon. Strategy shifts and Amazon stops being the focus. Or you decide we are not the right fit. Whatever the reason, you can end it, and you do not owe us an explanation.',
  flex: [
    ['You can leave any month.', 'No term to serve out.'],
    ['So can we.', 'If we stop believing we can make a big difference to your business, we say so.'],
    KEEP,
  ],
  faq: [
    'If we work together, is there a contract or a minimum term?',
    'No. It is month to month from day 1. You can end it for any reason. If we stop believing we can make a big difference to your business, we will tell you.',
  ],
}

const NINETY_DAYS: Terms = {
  meta: 'A 90-day engagement.',
  bullet: 'A 90-day engagement, then month to month if you want us to stay.',
  versusRow: 'A 90-day commitment, then month to month if you want us to stay',
  sectionLabel: 'The commitment',
  sectionTitle: '90 days, so the whole plan gets installed',
  sectionLead:
    'Fixing the account, training your team and installing our systems takes 90 days, so that is the commitment. You see your full audit first, free, so you know exactly what the 90 days will go into before you decide.',
  flex: [
    ['You decide after the audit.', 'No obligation until you have seen the work.'],
    ['No long contract after day 90.', 'Keep us month to month, or run it with your own team.'],
    ['You keep everything.', 'The SOPs, the Claude skills, the campaigns, listings and data are yours.'],
  ],
  faq: [
    'Is there a commitment?',
    'Yes, 90 days. That is how long it takes to fix the account, train your team and install the systems. The audit comes first and carries no obligation. After day 90, staying with us is month to month.',
  ],
}

export const TERMS: Record<ThemeKey, Terms> = {
  hoa: MONTH_TO_MONTH,
  install: NINETY_DAYS,
  audit: MONTH_TO_MONTH,
}
