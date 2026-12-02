'use client'

import React from 'react'
import { AtSign, Bitcoin, Check, Layers, Nfc, Send, Server, Zap } from 'lucide-react'
import { Phone, Screen } from './phone'
import { Reveal, SectionHeading } from './shared'

const steps = [
  {
    icon: Zap,
    tag: 'Lightning + Onchain',
    title: 'Two networks. One home screen.',
    body: 'Instant Lightning payments and onchain bitcoin live side by side. One balance in sats, USD or ARS, and one timeline for everything you send and receive.',
    bullets: ['Lightning for the everyday', 'Onchain for the long run', 'Fiat conversion built in'],
    src: '/android/home.jpg',
    alt: 'Home screen with balance in sats and a list of recent payments',
    rgb: '14 165 233'
  },
  {
    icon: Layers,
    tag: 'Hybrid custody · Wallet manager',
    title: 'Local keys. Remote wallets. Your call.',
    body: 'Hold onchain keys on this device and plug remote wallets in right next to them: Alby Hub, LNCurl, any NWC connection. The wallet manager adds them up and lets you choose where each payment comes from.',
    bullets: [
      'Local: keys stay in the Android Keystore',
      'Remote: connect over Nostr Wallet Connect',
      'One total across every wallet'
    ],
    src: '/android/wallets.jpg',
    alt: 'Wallet manager listing remote wallets with their balances and a combined total',
    rgb: '0 160 133'
  },
  {
    icon: AtSign,
    tag: 'Lightning address manager',
    title: 'Every address you own, one tap apart.',
    body: 'Claim lightning addresses, point each one at the wallet that should receive, or forward it to another address as an alias. Pick a favourite and switch whenever you want.',
    bullets: ['Several addresses per account', 'Route each one to its own wallet', 'Aliases that forward anywhere'],
    src: '/android/addresses.jpg',
    alt: 'Dropdown listing several lightning addresses, each linked to a wallet or alias',
    rgb: '139 92 246'
  },
  {
    icon: Send,
    tag: 'Send',
    title: 'Type a name. We find the rest.',
    body: 'Start typing and LaWallet suggests lightning addresses across the wallets people actually use. Paste, scan or pick one, then confirm with a swipe.',
    bullets: ['Smart address suggestions', 'Paste or scan from the same field', 'Swipe to confirm'],
    src: '/android/send.jpg',
    alt: 'Send screen suggesting lightning addresses on several domains for a typed name',
    rgb: '34 197 94'
  },
  {
    icon: Bitcoin,
    tag: 'Onchain',
    title: 'Onchain, with the good stuff on.',
    body: 'Choose your fee, bump it later with replace-by-fee, pay to Payjoin and send or receive Silent Payments. Modern bitcoin privacy without the homework.',
    bullets: ['Fast, normal, slow or custom fees', 'Replace-by-fee while pending', 'Silent Payments and Payjoin'],
    src: '/android/onchain.jpg',
    alt: 'Onchain send screen with network fee options and a swipe to send control',
    rgb: '247 147 26'
  },
  {
    icon: Nfc,
    tag: 'Pay via NFC',
    title: 'Tap. Paid.',
    body: 'Pay over NFC and manage your LaWallet cards from the same place: choose the wallet that funds each card, switch tap payments on or off and see when it was last used.',
    bullets: ['Tap to pay over Lightning', 'Pick the funding wallet per card', 'Freeze a card with one toggle'],
    src: '/android/cards.jpg',
    alt: 'My Cards screen showing an NFC card, its balance and a tap payments toggle',
    rgb: '229 57 53'
  },
  {
    icon: Server,
    tag: 'Your instance',
    title: 'Your community. Your server.',
    body: 'Connect the app to any LaWallet instance, whether it belongs to your community or runs on your own domain. Plugins, background notifications and app lock come along.',
    bullets: ['Works with any LaWallet instance', 'Extend it with plugins', 'App lock and background notifications'],
    src: '/android/settings.jpg',
    alt: 'Settings screen with the connected LaWallet instance, plugins and security options',
    rgb: '38 166 154'
  }
]

export const Showcase = () => {
  const [active, setActive] = React.useState(0)
  const stepRefs = React.useRef<(HTMLDivElement | null)[]>([])

  // The step crossing the middle of the viewport drives the sticky phone.
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' }
    )
    stepRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="tour" className="scroll-mt-20 pt-20 sm:pt-28 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading
          eyebrow="Take the tour"
          sub="Seven screens that cover the whole wallet. Scroll and watch the phone follow."
        >
          One app. <span className="text-gradient-gold">Every way to pay.</span>
        </SectionHeading>

        <div className="grid lg:grid-cols-2 gap-x-16">
          {/* Sticky phone — desktop only */}
          <div className="hidden lg:block">
            <div
              className="sticky flex items-center justify-center gap-8"
              style={{ top: 'max(5.5rem, calc(50vh - 18.5rem))' }}
            >
              <div
                aria-hidden
                className="absolute inset-x-16 inset-y-20 -z-10 rounded-full blur-[110px] transition-colors duration-700"
                style={{ backgroundColor: `rgb(${steps[active].rgb} / 0.3)` }}
              />
              <Phone statusSrc={steps[active].src} className="sm:w-[270px]">
                {steps.map((step, i) => (
                  <Screen
                    key={step.src}
                    src={step.src}
                    alt={step.alt}
                    className={`transition-all duration-700 ease-out ${
                      i === active
                        ? 'opacity-100 translate-y-0 scale-100'
                        : `opacity-0 scale-95 ${i < active ? '-translate-y-10' : 'translate-y-10'}`
                    }`}
                  />
                ))}
              </Phone>
              <div className="flex flex-col gap-2" aria-hidden>
                {steps.map((step, i) => (
                  <span
                    key={step.tag}
                    className={`w-1 rounded-full transition-all duration-500 ${
                      i === active ? 'h-8 bg-lw-teal' : 'h-2 bg-white/15'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            {steps.map((step, i) => (
              <div
                key={step.tag}
                ref={(el) => {
                  stepRefs.current[i] = el
                }}
                data-step={i}
                className={`flex flex-col justify-center py-12 lg:py-0 lg:min-h-[78vh] transition-opacity duration-500 ${
                  i === active ? '' : 'lg:opacity-30'
                }`}
              >
                <Reveal>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-white/25">0{i + 1}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-mono text-white/70">
                      <step.icon className="h-3.5 w-3.5" style={{ color: `rgb(${step.rgb})` }} />
                      {step.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-md text-white/50 leading-relaxed">{step.body}</p>
                  <ul className="mt-6 space-y-2.5">
                    {step.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2.5 text-sm text-white/70">
                        <Check className="h-4 w-4 shrink-0 text-lw-teal" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                {/* Inline phone — mobile / tablet */}
                <Reveal delay={150} className="relative mt-10 flex justify-center lg:hidden">
                  <div
                    aria-hidden
                    className="absolute inset-x-10 inset-y-16 -z-10 rounded-full blur-[90px]"
                    style={{ backgroundColor: `rgb(${step.rgb} / 0.25)` }}
                  />
                  <Phone statusSrc={step.src} className="w-[230px] sm:w-[260px]">
                    <img
                      src={step.src}
                      alt={step.alt}
                      loading="lazy"
                      draggable={false}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  </Phone>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
