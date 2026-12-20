import { timingSafeEqual } from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { syncToActiveCampaign } from '@/lib/activecampaign'

/**
 * POST /api/iclosed?key=<ICLOSED_WEBHOOK_SECRET>
 *
 * Receives iClosed webhooks (Settings -> Developer in iClosed) for the paid
 * landing pages under /lp, which book through the iClosed embed and never
 * touch /api/lead. Each call creates or updates the contact in ActiveCampaign,
 * subscribes it to the master list, applies the audit landing-page tag and
 * attaches the application answers as a note.
 *
 * Works the same when Zapier or Make forwards the iClosed payload here.
 * Recommended iClosed trigger: "Call booked" (one webhook per lead).
 *
 * Env vars:
 *   ICLOSED_WEBHOOK_SECRET  (required) shared secret. iClosed does not sign
 *                           webhooks, so the secret travels in the URL (?key=)
 *                           or the x-webhook-secret header. Unset = endpoint off.
 *   AC_TAG_OBG_AUDIT_LP     ActiveCampaign tag applied to these leads.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SECRET = process.env.ICLOSED_WEBHOOK_SECRET || ''

type Json = Record<string, unknown>

const isObject = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v)

function secretMatches(given: string): boolean {
  const a = Buffer.from(given)
  const b = Buffer.from(SECRET)
  return a.length === b.length && timingSafeEqual(a, b)
}

/** First non-empty string found under any of `keys`, looking in each object in order. */
function pick(sources: Json[], keys: string[]): string {
  for (const src of sources) {
    for (const key of keys) {
      const v = src[key]
      if (typeof v === 'string' && v.trim()) return v.trim()
      if (typeof v === 'number') return String(v)
    }
  }
  return ''
}

/** Form answers arrive either as label keys or as numbered N_question / N_response pairs. */
function answerLines(qa: Json): string[] {
  const lines: string[] = []
  const seen = new Set<string>()
  for (const [key, value] of Object.entries(qa)) {
    const m = key.match(/^(\d+)_question$/)
    if (m) {
      const response = qa[`${m[1]}_response`]
      if (typeof value === 'string' && response != null) {
        lines.push(`${value}: ${String(response)}`)
        seen.add(`${m[1]}_response`)
      }
      continue
    }
    if (/^\d+_response$/.test(key) || seen.has(key)) continue
    if (typeof value === 'string' || typeof value === 'number') lines.push(`${key}: ${value}`)
  }
  return lines.slice(0, 30).map(l => l.slice(0, 400))
}

export async function POST(req: NextRequest) {
  if (!SECRET) {
    return NextResponse.json({ error: 'Webhook is not configured.' }, { status: 503 })
  }
  const given = req.nextUrl.searchParams.get('key') || req.headers.get('x-webhook-secret') || ''
  if (!secretMatches(given)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }
  if (!isObject(body)) {
    return NextResponse.json({ error: 'Expected a JSON object.' }, { status: 400 })
  }

  // iClosed nests fields differently per trigger, so look in every likely place.
  const contact = isObject(body.contact) ? body.contact : {}
  const invitee = isObject(body.invitee) ? body.invitee : {}
  const event = isObject(body.event) ? body.event : {}
  const qa = isObject(body.questionsAndAnswers)
    ? body.questionsAndAnswers
    : isObject(contact.questionsAndAnswers)
      ? contact.questionsAndAnswers
      : {}
  const sources = [contact, invitee, body, qa]

  const email = pick(sources, ['email', 'invitee_email', 'Email Address', 'Email']).toLowerCase()
  if (!email || !EMAIL_RE.test(email)) {
    // Acknowledge so iClosed does not keep retrying a payload we can never use.
    console.warn('[iclosed] payload without a usable email, keys:', Object.keys(body).join(','))
    return NextResponse.json({ ok: true, skipped: 'no email' })
  }
  const firstName =
    pick(sources, ['firstName', 'first_name', 'invitee_first_name']) ||
    pick(sources, ['Full Name', 'name', 'invitee_name']).split(/\s+/)[0] ||
    ''

  const hook = pick([body], ['hookType', 'trigger', 'type'])
  const status = pick([contact, body], ['status'])
  const eventName = pick([event, body], ['name', 'eventName', 'event_name'])
  const page = pick([body, contact], ['Referrer_Url_Embed', 'referrer', 'referrerUrl'])
  const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
    .map(k => [k, pick([body, contact], [k, `first_${k}`])])
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)

  const note = [
    `iClosed${hook ? ` (${hook})` : ''}`,
    status && `Status: ${status}`,
    eventName && `Event: ${eventName}`,
    page && `Page: ${page}`,
    ...utm,
    ...answerLines(qa),
  ]
    .filter(Boolean)
    .join('\n')

  const tag = Number(process.env.AC_TAG_OBG_AUDIT_LP)
  const tagId = Number.isFinite(tag) && tag > 0 ? tag : null

  // Always log so a lead is recoverable from the function logs if AC is down.
  console.log('[iclosed]', JSON.stringify({ email, firstName, hook, status, eventName, tagId, ts: new Date().toISOString() }))

  const result = await syncToActiveCampaign(firstName, email, tagId, note, '[iclosed]')
  if (!result.ok) {
    console.error('[iclosed] AC sync failed:', result.error)
    // 502 lets the sender retry; the lead is already in the logs above.
    return NextResponse.json({ ok: false }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed. POST the iClosed webhook payload.' }, { status: 405 })
}
