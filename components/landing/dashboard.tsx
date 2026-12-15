'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'

// Demo data only. Sections and columns follow the real lawallet-nwc admin (apps/web/app/admin).
type Tone = 'btc' | 'ln' | 'usdt'
type Row = [name: string, sub: string, tag: string, value: string, tone?: Tone, logo?: string]
type Page = {
  title: string
  slug: string
  btn: string
  stats: [string, string][]
  rows: Row[]
  rails?: boolean
  lede?: string
  gallery?: boolean
}

const PAGES: Page[] = [
  {
    title: 'Addresses',
    slug: 'addresses',
    btn: 'New address',
    stats: [
      ['Addresses', '128'],
      ['Volume · 30 days', '4.2M sats'],
      ['Bolt cards', '36'],
    ],
    rails: true,
    rows: [
      ['ana', '@yourclub.org', 'Admin', '1.48M'],
      ['leo', '@yourclub.org', 'Member', '212K'],
      ['sofi', '@yourclub.org', 'Member', '96K'],
      ['shop', '@yourclub.org', 'Merchant', '3.1M'],
      ['mama', '@yourclub.org', 'Family', '48K'],
    ],
  },
  {
    title: 'Remote wallets',
    slug: 'remote-wallets',
    btn: 'New wallet',
    stats: [],
    lede: 'Generate wallets on the fly and assign them Lightning addresses.',
    rows: [
      ['ana', '@yourclub.org', 'NWC', '1.48M', undefined, 'nwc'],
      ['leo', '@yourclub.org', 'LNCurl', '212K', undefined, 'lncurl'],
      ['sofi', '@yourclub.org', 'LNCurl', '96K', undefined, 'lncurl'],
      ['shop', '@yourclub.org', 'NWC', '3.1M', undefined, 'nwc'],
      ['raffle', '@yourclub.org', 'LNCurl', '21K', undefined, 'lncurl'],
    ],
  },
  {
    title: 'Cards',
    slug: 'cards',
    btn: 'New card',
    stats: [],
    gallery: true,
    rows: [],
  },
  {
    title: 'Withdraw links',
    slug: 'withdraw-links',
    btn: 'New link',
    stats: [],
    lede: 'Generate links to claim sats.',
    rows: [
      ['21,000 sats', ' · Meetup raffle', 'in 2 days', 'Active', 'ln'],
      ['5,000 sats', ' · Welcome gift', 'by leo', 'Paid', 'usdt'],
      ['10,000 sats', ' · Bug bounty', 'in 6 days', 'Active', 'ln'],
      ['50,000 sats', ' · Hackathon', 'by sofi', 'Paid', 'usdt'],
      ['2,100 sats', ' · Coffee', 'expired', 'Revoked'],
    ],
  },
  {
    title: 'Swaps',
    slug: 'swaps',
    btn: 'New swap',
    stats: [
      ['Swaps · 30 days', '64'],
      ['Sent', '2.9M sats'],
      ['To bank', 'ARS 3.9M'],
    ],
    rows: [
      ['25,000 sats', ' → ARS 34,000', 'leo', 'Delivered', 'usdt'],
      ['120,000 sats', ' → ARS 163,200', 'shop', 'Delivered', 'usdt'],
      ['8,000 sats', ' → ARS 10,880', 'sofi', 'Pending', 'btc'],
      ['60,000 sats', ' → ARS 81,600', 'ana', 'Delivered', 'usdt'],
      ['15,000 sats', ' → ARS 20,400', 'mama', 'Delivered', 'usdt'],
    ],
  },
]

// Bolt card designs from the veintiuno.lat collection, the catalog the webapp imports (CARDS_URL in
// lawallet-nwc's import-veintiuno route). Portrait designs, loaded from veintiuno.lat; artists credited in the alt text.
// [number, community, artist, image, status]
const CARDS = [
  ['9', 'Escuelita Bitcoin', 'altafacha69', 'card9-40', 'Active'],
  ['40', 'Lago Bitcoin', 'noe21io', 'card40-40', 'Active'],
  ['18', 'Cuba Bitcoin', 'ikbenmartuu_', 'card18-40', 'Active'],
  ['25', 'Lago Bitcoin', 'ikbenmartuu_', 'card25-40', 'Active'],
  ['19', 'Bitcoin NEA', 'ikbenmartuu_', 'card19-40', 'Active'],
  ['27', 'Lago Bitcoin', 'abstractlai', 'card27-40', 'Unpaired'],
] as const
const N = CARDS.length

/**
 * Bolt cards as a stacked deck. It deals the next card every few seconds; a drag or swipe (any pointer) flicks the
 * front card away or brings the last one back, and hovering holds it still. Depth and motion are CSS (data-d).
 */
const CardGallery = () => {
  const [at, setAt] = useState(0)
  const [dx, setDx] = useState(0)
  const [hold, setHold] = useState(false)
  const start = useRef<number | null>(null)
  const [dragging, setDragging] = useState(false)
  const go = (i: number) => setAt(((i % N) + N) % N)

  useEffect(() => {
    if (hold || dragging || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setAt((a) => (a + 1) % N), 3000)
    return () => window.clearInterval(t)
  }, [hold, dragging, at]) // a new card restarts the 3 s count, so a swipe never gets an instant follow-up

  return (
    <div className="bc">
      <div
        className="bc-deck"
        data-drag={dragging ? '' : undefined}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setHold(false)}
        onPointerDown={(e) => {
          if (e.button === 0) start.current = e.clientX
        }}
        onPointerMove={(e) => {
          if (start.current === null) return
          const d = e.clientX - start.current
          // capture only once it is a drag, so a plain click still reaches the card under it
          if (!dragging && Math.abs(d) > 6) {
            e.currentTarget.setPointerCapture(e.pointerId)
            setDragging(true)
          }
          if (dragging) setDx(d)
        }}
        onPointerUp={() => {
          start.current = null
          if (dragging && Math.abs(dx) > 40) go(at - Math.sign(dx)) // left: next card, right: the last one back
          setDragging(false)
          setDx(0)
        }}
        onPointerCancel={() => {
          start.current = null
          setDragging(false)
          setDx(0)
        }}
      >
        {CARDS.map(([n, community, artist, img], i) => {
          const d = (i - at + N) % N
          return (
            <div
              key={n}
              className="bc-card"
              data-d={d}
              style={d === 0 ? ({ '--dx': dx } as CSSProperties) : undefined}
              onClick={() => d !== 0 && go(i)}
            >
              <div className="bc-face">
                <img
                  src={`https://veintiuno.lat/images/card-images/${img}.png`}
                  alt={`Veintiuno #${n}, ${community}, by ${artist}`}
                  width={370}
                  height={232}
                  loading="lazy"
                  draggable={false}
                />
                <i className="bc-shine" />
              </div>
            </div>
          )
        })}
      </div>
      <div className="bc-foot">
        <span className="bc-dots">
          {CARDS.map(([n], i) => (
            <button
              key={n}
              type="button"
              aria-label={`Card ${n}`}
              aria-current={i === at || undefined}
              onClick={() => go(i)}
            />
          ))}
        </span>
        <span className="dash-pill" data-tone={CARDS[at][4] === 'Active' ? 'ln' : undefined}>
          {CARDS[at][4]}
        </span>
      </div>
    </div>
  )
}

export const Dashboard = () => {
  const [at, setAt] = useState(0)
  const p = PAGES[at]
  return (
    <div className="dash">
      <div className="dash-bar" aria-hidden>
        <i />
        <i />
        <i />
        <span>yourclub.org/admin/{p.slug}</span>
      </div>
      <div className="dash-body">
        <nav aria-label="Admin demo">
          <img src="/logos/lawallet.svg" alt="" width={84} height={15} />
          {PAGES.map((pg, i) => (
            <button key={pg.slug} type="button" aria-current={i === at ? 'page' : undefined} onClick={() => setAt(i)}>
              {pg.title}
            </button>
          ))}
        </nav>
        <div className="dash-main" key={p.slug}>
          <div className="dash-head">
            <div>
              <small>yourclub.org</small>
              <b>{p.title}</b>
            </div>
            <span className="dash-btn">{p.btn}</span>
          </div>
          {p.stats.length > 0 && (
            <div className="dash-stats">
              {p.stats.map(([k, v]) => (
                <span key={k}>
                  <small>{k}</small>
                  <b>{v}</b>
                </span>
              ))}
            </div>
          )}
          {p.lede && <p className="dash-lede">{p.lede}</p>}
          {p.gallery && <CardGallery />}
          <div className="dash-rows">
            {p.rows.map(([name, sub, tag, value, tone, logo]) => (
              <div key={name + sub}>
                <span className="dash-av">
                  {logo ? (
                    <img src={`/logos/${logo}.svg`} alt={tag} width={18} height={18} />
                  ) : /\d/.test(name[0]) ? (
                    '⚡'
                  ) : (
                    name[0]
                  )}
                </span>
                <span className="dash-name">
                  {name}
                  <em>{sub}</em>
                </span>
                <small>{tag}</small>
                {p.rails && (
                  <span className="dash-rails">
                    <i data-tone="btc">SP</i>
                    <i data-tone="ln">LN</i>
                    <i data-tone="usdt">$</i>
                  </span>
                )}
                {tone ? (
                  <span className="dash-pill" data-tone={tone}>
                    {value}
                  </span>
                ) : (
                  <span className="dash-bal">{value}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
