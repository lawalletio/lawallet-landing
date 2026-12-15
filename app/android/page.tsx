import type { Metadata } from 'next'
import { AnimatedBackground, Footer, Header, Layers } from '@/components/landing'
import { AndroidStrip } from '@/components/android/hero'
import { Showcase } from '@/components/android/showcase'
import { Details, DownloadCta } from '@/components/android/details'

export const metadata: Metadata = {
  title: 'LaWallet for Android — Three layers. One wallet.',
  description:
    'A bitcoin wallet for every day: save onchain with silent payments and payjoin, spend over Lightning, bridge with USDT on Tron and Polygon. One address for all three. Free and open source.',
}

export default function AndroidPage() {
  return (
    <div className="android-page relative min-h-screen w-full">
      <AnimatedBackground layers />
      <Header />
      <main>
        <Layers />
        <AndroidStrip />
        <Showcase />
        <Details />
        <DownloadCta />
      </main>
      <Footer />
    </div>
  )
}
