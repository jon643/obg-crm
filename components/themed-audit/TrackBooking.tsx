'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

const BOOKING_ORIGIN = 'https://app.iclosed.io'
/** Long enough for Google and Meta to receive the booking before the page changes. */
const THANK_YOU_DELAY = 1500

function sendToMeta(...args: unknown[]) {
  ;(window as unknown as { fbq?: (...args: unknown[]) => void }).fbq?.(...args)
}

/**
 * Measures the path to a booked call on the ad pages:
 *   audit_cta_click      a button that leads to the booking form, with where it sits
 *   audit_form_start     first click into the booking form (also sent to Meta as AuditFormStart)
 *   audit_form_message   what the booking form reports as the visitor moves through it
 *   audit_call_booked    a call was booked (also sent to Meta as its standard Schedule event)
 * The form is another company's page in a frame, so what people type is never seen here.
 *
 * After a booking the visitor moves on to our own thank-you page (/lp/booked). It is told only
 * which ad page they came from, never who they are. The booking is counted here and not there,
 * so reloading the thank-you page cannot count it twice.
 */
export default function TrackBooking({ page }: { page: string }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href="#apply"]')
      if (link) trackEvent('audit_cta_click', { page, spot: link.getAttribute('data-spot') ?? 'page' })
    }

    let started = false
    const onBlur = () => {
      // Clicking into a frame moves focus to it, which is the only sign the page gets.
      window.setTimeout(() => {
        const el = document.activeElement
        if (started || el?.tagName !== 'IFRAME' || !el.closest('#apply')) return
        started = true
        trackEvent('audit_form_start', { page })
        sendToMeta('trackCustom', 'AuditFormStart', { page })
      }, 0)
    }

    const seen = new Set<string>()
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== BOOKING_ORIGIN) return
      const type = typeof e.data?.type === 'string' ? e.data.type.slice(0, 60) : ''
      if (!type || type === 'iclosed.widget_height' || seen.has(type)) return
      seen.add(type)
      trackEvent('audit_form_message', { page, type })
      if (type === 'iclosed.call_scheduled') {
        trackEvent('audit_call_booked', { page })
        sendToMeta('track', 'Schedule', { content_name: page })
        const from = page.split('/').pop() ?? ''
        window.setTimeout(() => window.location.assign(`/lp/booked?from=${encodeURIComponent(from)}`), THANK_YOU_DELAY)
      }
    }

    document.addEventListener('click', onClick)
    window.addEventListener('blur', onBlur)
    window.addEventListener('message', onMessage)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('message', onMessage)
    }
  }, [page])

  return null
}
