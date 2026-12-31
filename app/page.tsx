import type { CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, BookOpen, Github } from 'lucide-react'
import {
  AnimatedBackground,
  Dashboard,
  Footer,
  Header,
  IdlePhone,
  RunEverywhere,
  VERCEL_DEPLOY_URL,
} from '@/components/landing'

const WHO = ['Private', 'Family', 'Friends', 'Community']

// Facts: android-wallet v1.9.1 / v1.10.0, lawallet-nwc v2.11.0 / v2.12.0 changelogs.
const LAYERS = [
  {
    tone: 'btc',
    mark: 'bitcoin',
    net: 'Onchain',
    title: 'Silent payments',
    tag: 'Private',
    text: 'A fresh onchain address for every payment, from one reusable name. Nobody watching the chain links them.',
    std: 'BIP-352 · BIP-353',
  },
  {
    tone: 'ln',
    mark: 'lightning',
    net: 'Lightning',
    title: 'Lightning address',
    tag: 'Interoperable',
    text: 'Works with any wallet that speaks Lightning addresses. Sats in a second, for coffee-sized payments.',
    std: 'LUD-16 · BOLT12',
  },
  {
    tone: 'usdt',
    mark: 'dollars',
    net: 'USDT',
    title: 'UMA protocol',
    tag: 'Bridge',
    text: 'Dollars to the same name, settled in USDT. The bridge to the fiat world, without leaving your wallet.',
    std: 'UMA · Polygon · Tron',
  },
] as const

const NODES = [
  {
    logo: '/logos/umbrel.svg',
    name: 'Umbrel',
    tone: 'ln',
    text: 'Install it from the Umbrel app store.',
    href: 'https://apps.umbrel.com/app/lawallet-nwc',
    cta: 'Open in the app store',
  },
  {
    logo: '/logos/start9.svg',
    name: 'Start9',
    tone: 'usdt',
    text: 'Install it from the Start9 community marketplace.',
    href: 'https://marketplace.start9.com/?registry=https:%2F%2Fcommunity-registry.start9.com%2F&id=lawallet-nwc',
    cta: 'Open in the marketplace',
  },
  {
    logo: '/logos/vercel.svg',
    name: 'Vercel',
    tone: 'btc',
    text: 'Deploy to the cloud and connect your domain.',
    href: VERCEL_DEPLOY_URL,
    cta: 'Deploy now',
  },
] as const

// A commit-graph texture behind the open source section: 53 weeks × 7 days, seeded so every build draws the same one.
const GRAPH = Array.from({ length: 53 * 7 }, (_, k) => {
  const x = Math.sin(k * 12.9898) * 43758.5453
  const r = x - Math.floor(x)
  return r < 0.38 ? 0 : r < 0.62 ? 1 : r < 0.8 ? 2 : r < 0.93 ? 3 : 4
})
const REPOS = [
  [
    'lawallet-nwc',
    'The webapp and server: addresses, users, cards, NWC.',
    'https://github.com/lawalletio/lawallet-nwc',
  ],
  ['android-wallet', 'The mobile wallet: onchain, Lightning and USDT.', 'https://github.com/lawalletio/android-wallet'],
  ['lawallet-startos', 'The Start9 package.', 'https://github.com/lawalletio/lawallet-startos'],
  ['sdk', 'TypeScript SDK and React hooks.', 'https://github.com/lawalletio/sdk'],
  ['branding', 'Logo, tokens and components.', 'https://github.com/lawalletio/branding'],
] as const

const WEBAPP_URL = 'https://beta.lawallet.io'

// Facts: lawallet-nwc README (admin dashboard) and docs/MCP.md, android-wallet release notes v1.9.1 / v1.10.0.
const TRY = [
  {
    key: 'webapp',
    tone: 'ln',
    label: 'Webapp · for communities',
    title: 'LaWallet webapp',
    text: 'Your own Lightning address server. Connect a domain, invite your people, run it from one dashboard.',
    points: [
      'Lightning addresses on your domain, routed over NWC',
      'Nostr login and identities for every member',
      'Bolt card fleet: designs, NTAG424 cards, activation',
      'Admin roles, activity and settings in one place',
      'MCP server built in: connect Claude, ChatGPT or Cursor',
    ],
    page: '/webapp',
    pageCta: 'Explore the webapp',
    ext: WEBAPP_URL,
    extCta: 'Live demo',
  },
  {
    key: 'android',
    tone: 'btc',
    label: 'Android app · for everyone',
    title: 'LaWallet for Android',
    text: 'A wallet for every day that grows with you, from your first sats to your own keys.',
    points: [
      'Onchain with silent payments, payjoin and multisig',
      'Lightning address, Nostr Wallet Connect, Bolt cards',
      'USDT on Tron and Polygon, with bank cash-out',
      'Free and open source, on Zapstore or as an APK',
    ],
    page: '/android',
    pageCta: 'Explore the wallet',
    ext: 'https://zapstore.dev/apps/io.lawallet.wallet',
    extCta: 'Zapstore',
  },
] as const
const WALLET_URL = '/android#download'

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full">
      <AnimatedBackground />
      <Header />
      <main>
        <section className="stack">
          <div className="stack-copy">
            <p className="eyebrow">{'// Webapp + Android wallet'}</p>
            <h1>
              Ultimate
              <br />
              <span>bitcoiners stack.</span>
            </h1>
            <p className="lead">Everything you need to be your own bank.</p>
            <div className="ctas">
              <a className="btn lg primary" href={WEBAPP_URL} target="_blank" rel="noopener noreferrer">
                Try the webapp
              </a>
              <a className="btn lg glass" href={WALLET_URL}>
                Get the Android app
              </a>
            </div>
          </div>
          <div className="stack-art">
            <Dashboard />
            <div className="stack-phone">
              <IdlePhone />
            </div>
          </div>
        </section>

        <section className="who">
          <h2>
            <span className="sr-only">Private infrastructure for your family, friends and community.</span>
            <span className="who-word" aria-hidden>
              {WHO.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </span>
            <br aria-hidden />
            <span aria-hidden>infrastructure.</span>
          </h2>
          <p className="lead">Your domain. Your rules.</p>
          <p className="who-sub">
            Give everyone at home, in your group or in your community a name like <b>you@yourdomain</b>, on a server you
            run. No company in the middle.
          </p>
        </section>

        <section className="one">
          <div className="one-addr" aria-hidden>
            <span>YOU</span>@yourclub.org
          </div>
          <p className="eyebrow">{'// One address · three layers'}</p>
          <h2>
            One address. <span>Three layers.</span>
          </h2>
          <p className="lead">Send and receive bitcoin as easily as you send an email.</p>
          <div className="one-grid">
            {LAYERS.map((l) => (
              <article key={l.net} className="one-card" data-tone={l.tone}>
                <i className="one-mark" style={{ '--mark': `url(/symbols/${l.mark}.svg)` } as CSSProperties} />
                <p className="one-net">
                  {l.net} <span aria-hidden>→</span>
                </p>
                <h3>{l.title}</h3>
                <span className="one-tag">{l.tag}</span>
                <p>{l.text}</p>
                <small>{l.std}</small>
              </article>
            ))}
          </div>
        </section>

        <RunEverywhere />

        <section className="nodes-sec">
          <p className="eyebrow">{'// Run it yourself'}</p>
          <h2>
            Backend <span>with one click.</span>
          </h2>
          <p className="lead">The whole server on your own node, or in the cloud. Then point your domain at it.</p>
          <div className="node-grid">
            {NODES.map((n) => (
              <a
                key={n.name}
                className="node-card"
                data-tone={n.tone}
                href={n.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="node-logo">
                  <img src={n.logo} alt="" width={40} height={40} />
                </span>
                <b>{n.name}</b>
                <p>{n.text}</p>
                <span className="node-cta">
                  {n.cta} <ArrowUpRight />
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="try">
          <p className="eyebrow">{'// Two apps · one stack'}</p>
          <h2>
            Try it. <span>Today.</span>
          </h2>
          <div className="try-grid">
            {TRY.map((t) => (
              <article key={t.key} className="try-card" data-tone={t.tone}>
                <small>{t.label}</small>
                <b>{t.title}</b>
                <p>{t.text}</p>
                <ul>
                  {t.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="try-ctas">
                  <a className="btn primary" href={t.page}>
                    {t.pageCta} <ArrowRight />
                  </a>
                  <a className="btn glass" href={t.ext} target="_blank" rel="noopener noreferrer">
                    {t.extCta} <ArrowUpRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="oss">
          <div className="oss-bg" aria-hidden>
            <i />
            <i />
            <i />
            <div className="oss-graph">
              {GRAPH.map((lv, k) => (
                <span key={k} data-lv={lv} />
              ))}
            </div>
          </div>
          <p className="eyebrow">{'// MIT licensed'}</p>
          <h2>
            Fully <span>open source.</span>
          </h2>
          <p className="lead">Read the code, run it, fork it. Every piece of the stack is public.</p>
          <div className="oss-grid">
            <a className="oss-card" href="https://docs.lawallet.io" target="_blank" rel="noopener noreferrer">
              <BookOpen />
              <b>Documentation</b>
              <p>Deploy guides, architecture, API and SDK reference.</p>
              <span>docs.lawallet.io</span>
            </a>
            {REPOS.map(([name, text, href]) => (
              <a key={name} className="oss-card" href={href} target="_blank" rel="noopener noreferrer">
                <Github />
                <b>{name}</b>
                <p>{text}</p>
                <span>github.com/lawalletio</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
