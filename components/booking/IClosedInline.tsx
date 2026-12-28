'use client'

import Script from 'next/script'
import { BOOKING_URL, ICLOSED_WIDGET_SRC } from '@/lib/booking'

interface Props {
  title?: string
  height?: number
  className?: string
}

/**
 * iClosed inline booking widget (Free Audit Discovery Call).
 * widget.js finds every .iclosed-widget element, including ones added later
 * (it watches the DOM), and injects the booking iframe into it.
 */
export default function IClosedInline({ title = 'Book your free OBG360™ Amazon Channel Audit call', height = 620, className = '' }: Props) {
  return (
    <>
      <div
        className={`iclosed-widget ${className}`.trim()}
        data-url={BOOKING_URL}
        title={title}
        style={{ width: '100%', height: `${height}px` }}
      />
      <Script id="iclosed-widget-js" src={ICLOSED_WIDGET_SRC} strategy="afterInteractive" />
    </>
  )
}
