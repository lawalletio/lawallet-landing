import { ArrowUpRight } from 'lucide-react'
import { IdlePhone } from './layers'

// Demo data. The map follows lawallet-nwc's own ConnectionMapMock (apps/web/components/landing/mockups).
type Pt = { x: number; y: number }
const ADDRS: (Pt & { name: string })[] = [
  { x: 16, y: 28, name: 'ana' },
  { x: 16, y: 54, name: 'leo' },
  { x: 16, y: 80, name: 'sofi' },
]
const WALLETS: (Pt & { name: string; sats: string })[] = [
  { x: 50, y: 40, name: 'Community NWC', sats: '128,400' },
  { x: 50, y: 74, name: 'LNCurl', sats: '2,100' },
]
const CARDS: (Pt & { name: string })[] = [
  { x: 84, y: 24, name: 'Card 01' },
  { x: 84, y: 50, name: 'Card 02' },
  { x: 84, y: 78, name: 'Card 03' },
]
const curve = (a: Pt, b: Pt) => {
  const dx = (b.x - a.x) / 2
  return `M${a.x} ${a.y}C${a.x + dx} ${a.y},${b.x - dx} ${b.y},${b.x} ${b.y}`
}
const EDGES = [
  curve(ADDRS[0], WALLETS[0]),
  curve(ADDRS[1], WALLETS[0]),
  curve(ADDRS[2], WALLETS[1]),
  curve(WALLETS[0], CARDS[0]),
  curve(WALLETS[0], CARDS[1]),
  curve(WALLETS[1], CARDS[2]),
]

const ConnectionMap = () => (
  <div className="cmap">
    {['Lightning addresses', 'Remote wallets', 'NFC cards'].map((t, i) => (
      <small key={t} style={{ left: `${16 + i * 34}%` }}>
        {t}
      </small>
    ))}
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      {EDGES.map((d, i) => (
        <g key={i}>
          <path d={d} />
          <path d={d} className="cmap-flow" style={{ animationDelay: `${i * 0.4}s` }} />
        </g>
      ))}
    </svg>
    {ADDRS.map((n) => (
      <span key={n.name} className="cmap-node" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
        <i>@</i>
        {n.name}
      </span>
    ))}
    {WALLETS.map((n) => (
      <span key={n.name} className="cmap-node cmap-wallet" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
        <b>{n.name}</b>
        <em>{n.sats} sats</em>
      </span>
    ))}
    {CARDS.map((n) => (
      <span key={n.name} className="cmap-node cmap-card" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
        {n.name}
      </span>
    ))}
  </div>
)

// A decorative QR (finder squares + seeded noise). It does not encode anything.
const QR = (() => {
  const n = 25
  let seed = 11
  const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648
  const finder = (x: number, y: number) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)
  let d = ''
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!finder(x, y) && rnd() < 0.5) d += `M${x} ${y}h1v1h-1z`
  for (const [x, y] of [[0, 0], [n - 7, 0], [0, n - 7]]) d += `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`
  return d
})()

const Pos = () => (
  <div className="pos">
    <div className="pos-paper">
      <i />
      <i />
      <i />
    </div>
    <div className="pos-body">
      <div className="pos-scr">
        <small>Charge</small>
        <b>2,500</b>
        <em>sats ≈ ARS 3,400</em>
        <svg viewBox="-2 -2 29 29" className="pos-qr">
          <rect x="-2" y="-2" width="29" height="29" rx="2" />
          <path d={QR} fillRule="evenodd" />
        </svg>
        <span className="pos-tap">
          <i />
          or tap a card
        </span>
      </div>
    </div>
  </div>
)

const DEVICES = [
  {
    key: 'mobile',
    label: 'Mobile',
    title: 'Pay from your pocket.',
    text: 'Onchain, Lightning and USDT at one address. Swipe between layers, tap a card, scan a QR.',
    href: 'https://zapstore.dev/apps/io.lawallet.wallet',
    cta: 'Get it on Zapstore',
    tone: 'btc',
  },
  {
    key: 'browser',
    label: 'Browser',
    title: 'Manage your community.',
    text: 'Addresses, wallets and NFC cards, wired together on one map. Runs in any browser.',
    href: 'https://beta.lawallet.io',
    cta: 'Open the webapp',
    tone: 'ln',
  },
  {
    key: 'pos',
    label: 'POS',
    title: 'Charge at the counter.',
    text: 'Charge in sats or pesos. Show a QR, or let customers tap their card. Prints receipts.',
    href: 'https://zapstore.dev/apps/ar.lawallet.lawallet_pos',
    cta: 'Get it on Zapstore',
    tone: 'usdt',
  },
] as const

/**
 * Three devices on one lit stage, built in CSS 3D (perspective on the stage, depth from layered edges).
 * Each drifts and turns at its own rate with the scroll (CSS scroll timelines; static where unsupported).
 */
export const RunEverywhere = () => (
  <section className="rx">
    <div className="rx-bg" aria-hidden>
      <i data-tone="btc" />
      <i data-tone="ln" />
      <i data-tone="usdt" />
      <div className="rx-floor" />
    </div>

    <header className="rx-head">
      <p className="eyebrow">{'// Browser · Mobile · POS'}</p>
      <h2>
        Run <span>everywhere.</span>
      </h2>
      <p className="lead">One stack on every screen. Manage from the browser, pay from your phone, charge at the counter.</p>
    </header>

    <div className="rx-stage" aria-hidden>
      <span className="rx-shadow rx-shadow-lap" />
      <span className="rx-shadow rx-shadow-phone" />
      <span className="rx-shadow rx-shadow-pos" />

      <div className="rx-dev rx-lap">
        <div className="lap3-lid">
          <div className="lap3-cam" />
          <div className="lap-url">yourclub.org/admin/connections</div>
          <ConnectionMap />
        </div>
        <div className="lap3-deck">
          <i className="lap3-keys" />
          <i className="lap3-pad" />
        </div>
      </div>

      <div className="rx-dev rx-phone">
        <IdlePhone />
      </div>

      <div className="rx-dev rx-pos">
        <Pos />
      </div>
    </div>

    <div className="rx-cols">
      {DEVICES.map((d) => (
        <article key={d.key} className="rx-col" data-k={d.key} data-tone={d.tone}>
          <small>{d.label}</small>
          <h3>{d.title}</h3>
          <p>{d.text}</p>
          <a href={d.href} target="_blank" rel="noopener noreferrer">
            {d.cta} <ArrowUpRight />
          </a>
        </article>
      ))}
    </div>
  </section>
)
