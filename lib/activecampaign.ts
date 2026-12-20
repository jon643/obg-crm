/**
 * ActiveCampaign contact sync shared by the lead endpoints
 * (/api/lead for site forms, /api/iclosed for iClosed bookings).
 *
 * Env vars (Vercel -> Project -> Settings -> Environment Variables):
 *   AC_API_URL  default: https://onlinebrandgrowth.api-us1.com
 *   AC_API_KEY  (required) ActiveCampaign API key (AC -> Settings -> Developer)
 *   AC_LIST_ID  default: 3 (Master Contact List)
 */

const AC_API_URL = process.env.AC_API_URL || 'https://onlinebrandgrowth.api-us1.com'
const AC_API_KEY = process.env.AC_API_KEY || ''
const AC_LIST_ID = process.env.AC_LIST_ID || '3'

/**
 * Create or update a contact by email, subscribe it to the master list,
 * optionally attach a note, and optionally apply a tag (the tag is what
 * triggers an automation). `logPrefix` labels warnings in the function logs.
 */
export async function syncToActiveCampaign(
  firstName: string,
  email: string,
  tagId: number | null,
  note?: string,
  logPrefix = '[lead]',
): Promise<{ ok: boolean; contactId?: string; error?: string }> {
  if (!AC_API_KEY) {
    return { ok: false, error: 'AC_API_KEY not configured' }
  }

  const headers = {
    'Api-Token': AC_API_KEY,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  }

  try {
    // 1) Create or update the contact (sync is idempotent on email)
    const syncRes = await fetch(`${AC_API_URL}/api/3/contact/sync`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ contact: { email, firstName } }),
    })

    if (!syncRes.ok) {
      const errText = await syncRes.text().catch(() => '')
      return { ok: false, error: `contact/sync ${syncRes.status}: ${errText.slice(0, 200)}` }
    }

    const syncData = (await syncRes.json()) as { contact?: { id: string } }
    const contactId = syncData.contact?.id
    if (!contactId) {
      return { ok: false, error: 'contact/sync returned no contact id' }
    }

    // 2) Subscribe them to the list (status: 1 = active subscriber).
    // AC returns 422 on duplicate subscriptions -- that's fine.
    const listRes = await fetch(`${AC_API_URL}/api/3/contactLists`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        contactList: { list: Number(AC_LIST_ID), contact: Number(contactId), status: 1 },
      }),
    })
    if (!listRes.ok && listRes.status !== 422) {
      const errText = await listRes.text().catch(() => '')
      console.warn(`${logPrefix} contactLists`, listRes.status, errText.slice(0, 200))
    }

    // 2b) Attach the application answers as a note on the contact.
    if (note) {
      const noteRes = await fetch(`${AC_API_URL}/api/3/notes`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ note: { note, relid: Number(contactId), reltype: 'Subscriber' } }),
      })
      if (!noteRes.ok) {
        const errText = await noteRes.text().catch(() => '')
        console.warn(`${logPrefix} notes`, noteRes.status, errText.slice(0, 200))
      }
    }

    // 3) Apply the trigger tag -- this is what fires the automation.
    if (tagId === null) return { ok: true, contactId }
    const tagRes = await fetch(`${AC_API_URL}/api/3/contactTags`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        contactTag: { contact: Number(contactId), tag: tagId },
      }),
    })
    if (!tagRes.ok && tagRes.status !== 422) {
      const errText = await tagRes.text().catch(() => '')
      console.warn(`${logPrefix} contactTags`, tagRes.status, errText.slice(0, 200))
    }

    return { ok: true, contactId }
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'unknown AC error',
    }
  }
}
