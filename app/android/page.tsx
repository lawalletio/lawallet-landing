import type { Metadata } from 'next'
import { AnimatedBackground, Footer } from '@/components/landing'
import { AndroidHeader, AndroidHero, AndroidStrip } from '@/components/android/hero'
import { Showcase } from '@/components/android/showcase'
import { Details, DownloadCta } from '@/components/android/details'

export const metadata: Metadata = {
  title: 'LaWallet for Android — Lightning + Onchain wallet',
  description:
    'A native Android bitcoin wallet with Lightning and Onchain, hybrid custody, Silent Payments, Payjoin, NFC payments and a lightning address manager. Free and open source.',
}

export default function AndroidPage() {
  return (
    <div className="android-page relative min-h-screen w-full noise-overlay">
      <AnimatedBackground />
      <div className="relative z-10 flex flex-col">
        <AndroidHeader />
        <main>
          <AndroidHero />
          <AndroidStrip />
          <Showcase />
          <Details />
          <DownloadCta />
        </main>
        <Footer />
      </div>
    </div>
  )
}
