import type { Metadata } from 'next'

// Everything under /lp is a paid-traffic landing page: keep all of it out of search engines.
export const metadata: Metadata = {
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export default function LandingPagesLayout({ children }: { children: React.ReactNode }) {
  return children
}
