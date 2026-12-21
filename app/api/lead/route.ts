import { NextRequest, NextResponse } from 'next/server'
import { syncToActiveCampaign } from '@/lib/activecampaign'

/**
 * POST /api/lead
 *
 * Lead capture endpoint for every lead-magnet page on the site
 * (Unauthorized Seller Playbook, Fee Changes Digest, Profit Calculator, ...).
 *
 * Validates input, syncs the contact into ActiveCampaign, subscribes them to
 * the master list, and applies the lead-magnet tag that matches the
 * submission's `source` (see TAG_BY_SOURCE) -- which triggers that magnet's
 * nurture automation. Unknown sources fall back to AC_TAG_ID.
 *
 * `firstName` is optional: some forms (e.g. the fee changes digest) collect
 * email only.
 *
 * Required env vars (Vercel -> Project -> Settings -> Environment Variables):
 *   AC_API_URL  default: https://onlinebrandgrowth.api-us1.com
 *   AC_API_KEY  (required) ActiveCampaign API key (AC -> Settings -> Developer)
 *   AC_LIST_ID  default: 3 (Master Contact List)
 *   AC_TAG_ID   default: 2 (Lead Magnet: Playbook) -- fallback tag
 *
 * The endpoint NEVER fails the submission solely because AC is unreachable --
 * we still log the lead to Vercel function logs and return 200.
 */

interface LeadPayload {
  firstName?: string
  email?: string
  source?: string
  location?: string
  // Landing-page application fields (OBG audit + Stoic Brands apply forms)
  brand?: string
  website?: string
  amazonStatus?: string
  revenue?: string
  skus?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const AC_TAG_ID = process.env.AC_TAG_ID || '2'

// Map a submission's `source` to the ActiveCampaign tag that triggers its
// nurture automation. Add a line here when you launch a new lead magnet.
const TAG_BY_SOURCE: Record<string, number> = {
  'unauthorized-seller-playbook': 2, // Lead Magnet: Playbook
  playbook: 2, // Lead Magnet: Playbook
  fees: 3, // Lead Magnet: Fees Digest
  'fees-hub': 3, // Lead Magnet: Fees Digest
  calculator: 1, // Lead Magnet: Calculator
  'amazon-audit-playbook': 5, // Lead Magnet: DIY Audit
  'diy-audit': 5, // Lead Magnet: DIY Audit
}

// Paid-traffic landing pages. Their tags are set by env var so they never fall
// back to the Playbook tag (which would start the wrong nurture sequence).
// Until the env var is set the contact is still created, listed and annotated.
const LANDING_TAG_ENV: Record<string, string | undefined> = {
  'obg-audit-lp': process.env.AC_TAG_OBG_AUDIT_LP,
  'stoic-apply-lp': process.env.AC_TAG_STOIC_APPLY_LP,
}

export async function POST(req: NextRequest) {
  let body: LeadPayload
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const firstName = (body.firstName ?? '').trim()
  const email = (body.email ?? '').trim().toLowerCase()
  const source = (body.source ?? 'unknown').trim()
  const location = (body.location ?? 'unknown').trim()

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 },
    )
  }

  const clean = (v?: string) => (v ?? '').trim().slice(0, 300)
  const application = {
    brand: clean(body.brand),
    website: clean(body.website),
    amazonStatus: clean(body.amazonStatus),
    revenue: clean(body.revenue),
    skus: clean(body.skus),
  }
  const isLanding = source in LANDING_TAG_ENV
  const landingTag = Number(LANDING_TAG_ENV[source])
  const tagId: number | null = isLanding
    ? (Number.isFinite(landingTag) && landingTag > 0 ? landingTag : null)
    : (TAG_BY_SOURCE[source] ?? Number(AC_TAG_ID))
  const note = isLanding
    ? [
        `Landing page application (${source})`,
        `Brand: ${application.brand}`,
        `Website: ${application.website}`,
        `Amazon status: ${application.amazonStatus}`,
        `Annual revenue: ${application.revenue}`,
        `SKUs: ${application.skus}`,
      ].join('\n')
    : undefined

  // Always log so leads aren't lost even if AC integration breaks.
  console.log(
    '[lead]',
    JSON.stringify({ firstName, email, source, tagId, location, ...(isLanding ? application : {}), ts: new Date().toISOString() }),
  )

  const result = await syncToActiveCampaign(firstName, email, tagId, note)
  if (!result.ok) {
    // Soft-fail: don't block the user's thank-you redirect. Log loudly for ops.
    console.error('[lead] AC sync failed:', result.error)
  } else {
    console.log('[lead] AC contact created/updated:', result.contactId)
  }

  return NextResponse.json({ ok: true })
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. POST application/json with { email, source }.' },
    { status: 405 },
  )
}
