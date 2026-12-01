'use client'

import React from 'react'
import { ArrowLeftRight, Bitcoin, Download, Nfc, Radio, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useScrollProgress } from '@/components/landing/hooks'
import { Phone } from './phone'
import { AndroidIcon, DownloadButtons, Reveal, ZAPSTORE_URL } from './shared'

export const AndroidHeader = () => {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 py-3 px-4 backdrop-blur-xl border-b transition-all duration-500 animate-fade-in-down ${
        scrolled
          ? 'bg-lw-dark/80 border-lw-gold/10 shadow-lg shadow-lw-dark/50'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <a href="/" aria-label="LaWallet home" className="flex items-center gap-3">
          <img src="/logos/lawallet.svg" alt="LaWallet" className="h-6 w-auto opacity-90" />
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest border border-lw-gold/30 text-lw-teal bg-lw-gold/10">
            <AndroidIcon className="h-3 w-3" />
            Android
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {[
            ['#tour', 'Tour'],
            ['#details', 'Under the hood'],
            ['#download', 'Download'],
            ['/', 'For communities']
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-white/50 hover:text-lw-gold transition-colors duration-300"
            >
              {label}
            </a>
          ))}
        </nav>
        <Button
          size="sm"
          className="rounded-full bg-lw-gold hover:bg-lw-gold/90 text-black font-semibold transition-all duration-300 shadow-md shadow-lw-gold/20 hover:shadow-lw-gold/30"
          asChild
        >
          <a href={ZAPSTORE_URL} target="_blank" rel="noopener noreferrer">
            <Download className="h-3.5 w-3.5 mr-1.5" />
            DOWNLOAD
          </a>
        </Button>
      </div>
    </header>
  )
}

const chips = [
  { icon: Zap, label: 'Lightning', color: 'text-lightning_blue', pos: '-left-8 sm:-left-16 top-[14%]', delay: '0s' },
  { icon: Bitcoin, label: 'Onchain', color: 'text-[#f7931a]', pos: '-right-8 sm:-right-16 top-[32%]', delay: '1.5s' },
  { icon: Nfc, label: 'NFC', color: 'text-lw-teal', pos: '-left-6 sm:-left-12 bottom-[24%]', delay: '3s' },
  { icon: Radio, label: 'NWC', color: 'text-nwc-purple', pos: '-right-6 sm:-right-12 bottom-[10%]', delay: '4.5s' }
]

export const AndroidHero = () => {
  const { ref: phoneRef, scrollProgress } = useScrollProgress()
  // Phone starts tilted in 3D and straightens up as the page scrolls.
  const tilt = 1 - scrollProgress

  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-[1.1fr_0.9fr] items-center gap-16 lg:gap-8">
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border border-lw-gold/20 text-lw-teal bg-lw-gold/5">
              <AndroidIcon className="h-3.5 w-3.5" />
              LaWallet for Android
              <span aria-hidden className="inline-block w-px h-3 bg-lw-gold/30" />
              Open source
            </span>
          </Reveal>

          <Reveal delay={150}>
            <h1 className="mt-8 text-5xl sm:text-7xl font-black tracking-tight leading-[0.92]">
              <span className="block pb-2 bg-gradient-to-r from-[#0EA5E9] via-[#00a085] to-[#00836d] bg-clip-text text-transparent">
                Every wallet.
              </span>
              <span className="block text-white">One swipe away.</span>
            </h1>
          </Reveal>

          <Reveal delay={300}>
            <p className="mt-8 max-w-xl mx-auto lg:mx-0 text-lg sm:text-xl text-white/50 leading-relaxed font-light">
              <span className="font-medium text-gradient-lightning">Lightning</span> and{' '}
              <span className="font-medium text-[#f7931a]">Onchain</span> in one native app. Hybrid
              custody keeps your keys on your phone and your remote wallets a swipe apart.
            </p>
          </Reveal>

          <Reveal delay={450}>
            <DownloadButtons className="mt-10 justify-center lg:justify-start" />
            <p className="mt-6 text-xs font-mono text-white/25">
              Free forever · No ads · Android 9+ · MIT
            </p>
          </Reveal>
        </div>

        <Reveal delay={300} className="relative flex flex-col items-center">
          <div ref={phoneRef} className="relative" style={{ perspective: '1400px' }}>
            <div
              aria-hidden
              className="absolute inset-0 -z-10 scale-125 rounded-full bg-gradient-to-br from-lightning_blue/25 via-lw-gold/25 to-nwc-purple/20 blur-[90px] animate-pulse-glow"
            />
            <div
              className="relative will-change-transform"
              style={{
                transform: `rotateY(${-22 * tilt}deg) rotateX(${10 * tilt}deg)`,
                transition: 'transform 0.1s linear'
              }}
            >
              <Phone statusSrc="/android/home.jpg">
                {/* Two wallets side by side, auto-swiping like the real pager */}
                <div className="flex h-full animate-android-swipe">
                  {['home', 'alias'].map((name) => (
                    <img
                      key={name}
                      src={`/android/${name}.jpg`}
                      alt={
                        name === 'home'
                          ? 'LaWallet home screen showing a Lightning wallet balance and recent payments'
                          : 'LaWallet home screen after swiping to a second lightning address'
                      }
                      draggable={false}
                      className="h-full w-full shrink-0 object-cover object-top"
                    />
                  ))}
                </div>
                <span
                  aria-hidden
                  className="absolute left-1/2 top-[42%] -ml-5 h-10 w-10 rounded-full bg-white/25 ring-2 ring-white/40 backdrop-blur-sm animate-android-touch"
                />
              </Phone>

              {chips.map((chip) => (
                <span
                  key={chip.label}
                  className={`absolute ${chip.pos} flex items-center gap-1.5 rounded-full border border-white/10 bg-lw-dark/80 px-3 py-1.5 text-xs font-medium text-white shadow-xl shadow-black/50 backdrop-blur-md animate-float`}
                  style={{ animationDelay: chip.delay }}
                >
                  <chip.icon className={`h-3.5 w-3.5 ${chip.color}`} />
                  {chip.label}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-8 flex items-center gap-2 text-xs font-mono text-white/30">
            <ArrowLeftRight className="h-3.5 w-3.5 text-lw-teal" />
            swipe to switch wallets
          </p>
        </Reveal>
      </div>
    </section>
  )
}

const standards = [
  'Lightning', 'Onchain', 'BOLT11', 'Lightning Address', 'LNURL', 'LUD-03', 'Cashu', 'BIP-21',
  'Silent Payments', 'Payjoin', 'NWC', 'NFC', 'Nostr', 'Passkeys', 'RBF'
]

export const AndroidStrip = () => (
  <div className="relative py-6 overflow-hidden border-y border-white/[0.04]">
    <div className="animate-marquee marquee-track flex w-max gap-8 pr-8 whitespace-nowrap">
      {[...standards, ...standards].map((item, i) => (
        <span key={i} className="text-sm font-mono text-white/15 flex items-center gap-2">
          <span className="text-lw-gold/30">&#x26A1;</span>
          {item}
        </span>
      ))}
    </div>
  </div>
)
