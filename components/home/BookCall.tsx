'use client'

import { useRef, useEffect, useState } from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import { Clock, Video, Calendar } from 'lucide-react'
import IClosedInline from '@/components/booking/IClosedInline'

export default function BookCall() {
  const iframeContainerRef = useRef<HTMLDivElement>(null)
  const [iframeVisible, setIframeVisible] = useState(false)

  // Only load the iClosed booking widget once the section scrolls into view
  useEffect(() => {
    const el = iframeContainerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIframeVisible(true); observer.disconnect() } },
      { rootMargin: '200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <section className="section bg-obg-blue-darker" id="book-call">
      <div className="container-obg px-6 md:px-8 lg:px-12">

        <div className="max-w-5xl mx-auto">
          <div className="card-dark p-0 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* Left panel - info */}
              <div className="p-10 lg:p-14 bg-gradient-to-br from-obg-orange/10 to-transparent border-r border-obg-blue-light/20">
                <AnimatedSection direction="left">
                  <SectionLabel>Free Consultation</SectionLabel>
                  <h2 className="text-white mb-4">Get Your Free OBG360™ Amazon Channel Audit</h2>
                  <p className="text-obg-gray leading-relaxed mb-8">
                    On this free call via Google Meet, we&apos;ll learn about your brand and, if you&apos;re a fit, set you
                    up with your complimentary OBG360™ Amazon Channel Audit - a deep dive into your account with
                    specific recommendations to grow sales and profit. No pressure, no pitch deck.
                  </p>

                  <div className="space-y-4">
                    {[
                      { icon: Clock, text: '25 minutes' },
                      { icon: Video, text: 'Google Meet video call' },
                      { icon: Calendar, text: 'Pick a time that works for you' },
                    ].map(({ icon: Icon, text }) => (
                      <div key={text} className="flex items-center gap-3 text-obg-gray text-sm">
                        <div className="w-8 h-8 rounded-lg bg-obg-orange/10 flex items-center justify-center flex-shrink-0">
                          <Icon size={16} className="text-obg-orange" />
                        </div>
                        {text}
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-8 border-t border-obg-blue-light/20">
                    <p className="text-obg-gray text-sm">
                      Having trouble scheduling?{' '}
                      <a
                        href="mailto:growth@onlinebrandgrowth.com"
                        className="text-obg-orange hover:underline"
                      >
                        Email us directly
                      </a>
                    </p>
                  </div>
                </AnimatedSection>
              </div>

              {/* Right panel - iClosed booking embed (lazy: loads when scrolled into view) */}
              <div className="p-6 lg:p-8 flex flex-col" ref={iframeContainerRef}>
                <AnimatedSection direction="right" className="flex-1">
                  {iframeVisible ? (
                    <IClosedInline
                      title="Book your free OBG360™ Amazon Channel Audit call"
                      className="rounded-xl overflow-hidden"
                    />
                  ) : (
                    <div className="w-full rounded-xl min-h-[480px] lg:min-h-[600px] bg-obg-blue-light/10 animate-pulse" />
                  )}
                </AnimatedSection>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
