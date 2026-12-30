import type { Metadata } from 'next'
import Booked from '@/components/themed-audit/Booked'

// Where the 3 ad pages send people once a call is booked. Hidden from search engines.
export const metadata: Metadata = {
  title: 'Your call is booked | Online Brand Growth',
  description: 'Your call with Online Brand Growth is booked. Here is what happens on it and what to have ready.',
  alternates: { canonical: '/lp/booked' },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export default function BookedPage({ searchParams }: { searchParams: { from?: string | string[] } }) {
  const from = Array.isArray(searchParams.from) ? searchParams.from[0] : searchParams.from
  return <Booked from={from} />
}
