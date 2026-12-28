import type { Metadata } from 'next'
import ThemedLanding from '@/components/themed-audit/ThemedLanding'
import { THEMES } from '@/components/themed-audit/content'

const theme = THEMES.install

// Ad landing page for paid traffic: no site menu, hidden from search engines.
export const metadata: Metadata = {
  title: theme.metaTitle,
  description: theme.metaDescription,
  alternates: { canonical: theme.path },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export default function NinetyDayInstallPage() {
  return <ThemedLanding theme="install" />
}
