import type { Metadata } from 'next'
import ThemedLanding from '@/components/themed-audit/ThemedLanding'
import { THEMES } from '@/components/themed-audit/content'

const theme = THEMES.install

// Ad landing page for paid traffic: no site menu, hidden from search engines.
export const metadata: Metadata = {
  title: theme.metaTitle,
  description: theme.metaDescription,
  alternates: { canonical: theme.path },
  // What people see when the link is shared. Setting this replaces the site-wide preview, image included.
  openGraph: {
    type: 'website',
    siteName: 'Online Brand Growth',
    url: theme.path,
    title: theme.headline,
    description: theme.metaDescription,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Online Brand Growth' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: theme.headline,
    description: theme.metaDescription,
    images: ['/og-image.jpg'],
  },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export default function NinetyDayInstallPage() {
  return <ThemedLanding theme="install" />
}
