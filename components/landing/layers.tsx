'use client'

import React from 'react'
import { ArrowDownLeft, ArrowUpRight, BatteryFull, Copy, ScanQrCode, Signal, Wifi } from 'lucide-react'

/** The three layers. Facts and protocol names are checked against the wallet's release notes (v1.9.1, v1.10.0). */
export const LAYERS = [
  {
    id: 'save',
    tone: 'btc',
    n: '01',
    word: 'Save',
    net: 'Onchain',
    line: 'Private onchain bitcoin.',
    body: 'Your savings stay on your phone, in keys only you hold. Share one address forever: each payment to it lands at a fresh one-time address. Payjoin hides who paid whom.',
    tags: [
      ['BIP-352', 'Silent payments'],
      ['BIP-77', 'Payjoin'],
      ['BIP-353', '₿names'],
      ['PSBT', 'Hardware & multisig'],
    ],
    screen: {
      kind: 'Silent payments',
      balance: '1,480,000',
      unit: 'sats',
      fiat: '≈ $ 1,423.50',
      rows: [
        ['in', 'Silent payment', 'Yesterday', '+500,000'],
        ['out', 'Payjoin', '3 days ago', '−120,000'],
      ],
    },
  },
  {
    id: 'spend',
    tone: 'ln',
    n: '02',
    word: 'Spend',
    net: 'Lightning',
    line: 'Sats in a second.',
    body: 'Pay a coffee, a friend or a shop in a second. Get paid and zapped at your Lightning address, tap an NFC card at the counter, or bring your own wallet over Nostr Wallet Connect.',
    tags: [
      ['LUD-16', 'Lightning address'],
      ['BOLT12', 'Offers'],
      ['NIP-47', 'Wallet Connect'],
      ['NTAG424', 'Bolt cards'],
    ],
    screen: {
      kind: 'Lightning address',
      balance: '147,714',
      unit: 'sats',
      fiat: '≈ $ 142.08',
      rows: [
        ['in', 'sofi@lawallet.io', 'Just now', '+2,100'],
        ['out', 'Coffee', 'Settled · 2h ago', '−350'],
      ],
    },
  },
  {
    id: 'bridge',
    tone: 'usdt',
    n: '03',
    word: 'Bridge',
    net: 'Dollars',
    line: 'Sats and dollars. One wallet.',
    body: 'When the fiat world needs dollars, hold them next to your sats. Self-custody USDT on Tron and Polygon, signed on your phone. Cash out to any Argentine bank account.',
    tags: [
      ['TRC-20', 'Tron'],
      ['ERC-20', 'Polygon'],
      ['user@domain', 'Pay by name'],
      ['CBU · alias', 'Bank cash-out'],
    ],
    screen: {
      kind: 'USDT address',
      balance: '250.00',
      unit: 'USDT',
      fiat: 'Polygon · Tron',
      rows: [
        ['in', 'USDT received', 'Polygon · Today', '+50.00'],
        ['out', 'Pesos to bank', 'Delivered · Yesterday', '−20.00'],
      ],
    },
  },
] as const

const ADDRESS = 'ana@lawallet.io'

/**
 * Mouse drag for the phone's track. Touch and trackpads already swipe it natively (scroll-snap); a mouse can't, so
 * this scrolls it by hand while the button is down, then settles on the nearest screen, or the next one after a
 * flick past 15% of its width. The track's own scroll handler then picks the layer.
 */
const useMouseSwipe = (trackRef: React.RefObject<HTMLDivElement | null>) => {
  const start = React.useRef<{ x: number; left: number } | null>(null)
  const settle = (t: HTMLDivElement, i: number) => {
    const done = () => {
      if (t.dataset.drag === undefined) return
      t.style.scrollSnapType = ''
      delete t.dataset.drag
      t.dispatchEvent(new Event('scroll')) // let the track's handler pick the layer it landed on
    }
    t.addEventListener('scrollend', done, { once: true })
    window.setTimeout(done, 600) // ponytail: fallback where scrollend is missing (older Safari)
    t.scrollTo({ left: i * t.clientWidth, behavior: 'smooth' })
  }
  return {
    onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
      const t = trackRef.current
      if (!t || e.pointerType !== 'mouse' || e.button !== 0) return
      start.current = { x: e.clientX, left: t.scrollLeft }
      t.setPointerCapture(e.pointerId)
      t.style.scrollSnapType = 'none'
      t.dataset.drag = ''
    },
    onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
      const t = trackRef.current
      if (t && start.current) t.scrollLeft = start.current.left - (e.clientX - start.current.x)
    },
    onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => {
      const t = trackRef.current
      if (!t || !start.current) return
      const dx = e.clientX - start.current.x
      const from = Math.round(start.current.left / t.clientWidth)
      start.current = null
      const step = Math.abs(dx) > t.clientWidth * 0.15 ? -Math.sign(dx) : 0
      settle(t, Math.min(LAYERS.length - 1, Math.max(0, from + step)))
    },
  }
}

/** A phone whose three home screens swipe (scroll-snap, so a thumb works too). */
const Phone = ({
  active,
  trackRef,
  onTrackScroll,
  onPick,
}: {
  active: number
  trackRef: React.RefObject<HTMLDivElement | null>
  onTrackScroll: () => void
  onPick: (i: number) => void
}) => {
  const swipe = useMouseSwipe(trackRef)
  return (
    <div className="ph" data-tone={LAYERS[active].tone}>
      <div className="ph-glass">
        <div
          className="ph-track"
          ref={trackRef}
          onScroll={onTrackScroll}
          {...swipe}
          onPointerCancel={swipe.onPointerUp}
          aria-hidden
        >
          {LAYERS.map((l) => (
            <div key={l.id} className="ph-scr" data-tone={l.tone}>
              <i className="ph-mark" />
              <span className="ph-addr">
                <small>{l.screen.kind}</small>
                <span>
                  {ADDRESS} <Copy />
                </span>
              </span>
              <p className="ph-bal">
                {l.screen.balance}
                <small>{l.screen.unit}</small>
              </p>
              <p className="ph-fiat">{l.screen.fiat}</p>
              <div className="ph-rows">
                <b>Today</b>
                {l.screen.rows.map(([dir, who, when, amt]) => (
                  <span key={who} className={dir}>
                    <i>{dir === 'in' ? <ArrowDownLeft /> : <ArrowUpRight />}</i>
                    <span>
                      <b>{who}</b>
                      <small>{when}</small>
                    </span>
                    <em>{amt}</em>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="ph-status" aria-hidden>
          <span>9:41</span>
          <i />
          <span>
            <Signal />
            <Wifi />
            <BatteryFull />
          </span>
        </div>
        <div className="ph-dots" role="group" aria-label="Layer">
          {LAYERS.map((l, i) => (
            <button
              key={l.id}
              data-tone={l.tone}
              aria-label={`${l.word} (${l.net})`}
              aria-pressed={i === active}
              onClick={() => onPick(i)}
            />
          ))}
        </div>
        <div className="ph-bar" aria-hidden>
          <span>
            <ArrowDownLeft />
            Receive
          </span>
          <span className="ph-scan">
            <ScanQrCode />
          </span>
          <span>
            <ArrowUpRight />
            Send
          </span>
        </div>
      </div>
    </div>
  )
}

/** The phone on its own, cycling through its three screens until someone swipes it (home page). */
export const IdlePhone = () => {
  const [active, setActive] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const track = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef(0)

  React.useEffect(() => {
    if (held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setActive((a) => (a + 1) % LAYERS.length), 3200)
    return () => window.clearInterval(t)
  }, [held])

  React.useEffect(() => {
    const t = track.current
    if (t && Math.abs(t.scrollLeft - active * t.clientWidth) > 2)
      t.scrollTo({ left: active * t.clientWidth, behavior: 'smooth' })
  }, [active])

  const pick = (i: number) => {
    setHeld(true)
    setActive(i)
  }
  const onTrackScroll = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const t = track.current
      if (!t || t.dataset.drag !== undefined) return // a mouse drag settles first
      const i = Math.round(t.scrollLeft / t.clientWidth)
      if (i !== active) pick(i)
    }, 120)
  }

  return (
    <div className="lyr-mini" data-tone={LAYERS[active].tone}>
      <Phone active={active} trackRef={track} onTrackScroll={onTrackScroll} onPick={pick} />
    </div>
  )
}

/**
 * Hero + the pinned three-layer story. The phone stays on screen while the panels scroll past;
 * whichever block crosses the reading line sets the active layer, and the phone and the page light follow.
 * In the hero (no panel on the line yet) the phone idles through its three screens.
 * Desktop: the story on the left, an index and the phone on the right. Phone screens: the device on top.
 */
export const Layers = () => {
  const [active, setActive] = React.useState(1)
  const [idle, setIdle] = React.useState(true)
  const track = React.useRef<HTMLDivElement>(null)
  const hero = React.useRef<HTMLDivElement>(null)
  const panels = React.useRef<(HTMLElement | null)[]>([])
  const now = React.useRef({ active: 1, inPanels: false, timer: 0 })
  now.current.active = active
  const [reduce, setReduce] = React.useState(false)

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduce(mq.matches)
    const on = () => setReduce(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // the block on the reading line decides the layer
  React.useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const i = Number((e.target as HTMLElement).dataset.i)
          now.current.inPanels = i >= 0
          if (i < 0) setIdle(true)
          else {
            setIdle(false)
            setActive(i)
          }
        }
      },
      // on a phone the device covers the top half, so the line sits lower
      window.matchMedia('(max-width: 899px)').matches
        ? { rootMargin: '-75% 0px -25% 0px' }
        : { rootMargin: '-55% 0px -45% 0px' },
    )
    ;[hero.current, ...panels.current].forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  // idling in the hero
  React.useEffect(() => {
    if (!idle || reduce) return
    const t = window.setInterval(() => setActive((a) => (a + 1) % LAYERS.length), 3200)
    return () => window.clearInterval(t)
  }, [idle, reduce])

  // the phone follows the active layer
  React.useEffect(() => {
    const t = track.current
    if (!t) return
    const left = active * t.clientWidth
    if (Math.abs(t.scrollLeft - left) > 2) t.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
  }, [active, reduce])

  // a swipe or a dot picks a layer: in the panels the page scrolls to it, in the hero the idling stops
  const pick = (i: number) => {
    setActive(i)
    if (!now.current.inPanels) return setIdle(false)
    const el = panels.current[i]
    if (!el) return
    // desktop: the panel's top to mid-screen; phone: just below the device
    const stage = el.closest('.lyr')?.querySelector('.lyr-stage')
    const line =
      window.matchMedia('(max-width: 899px)').matches && stage
        ? stage.getBoundingClientRect().bottom - 32
        : window.innerHeight * 0.5
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - line,
      behavior: reduce ? 'auto' : 'smooth',
    })
  }
  const onTrackScroll = () => {
    window.clearTimeout(now.current.timer)
    now.current.timer = window.setTimeout(() => {
      const t = track.current
      if (!t || t.dataset.drag !== undefined) return // a mouse drag settles first
      const i = Math.round(t.scrollLeft / t.clientWidth)
      if (i !== now.current.active) pick(i)
    }, 120)
  }

  return (
    <section className="lyr" data-tone={LAYERS[active].tone}>
      <div className="lyr-sky" aria-hidden>
        {LAYERS.map((l, i) => (
          <i key={l.id} data-tone={l.tone} data-on={i === active} />
        ))}
      </div>

      <div className="lyr-hero" ref={hero} data-i="-1">
        <p className="lyr-eyebrow">{'// Bitcoin for every day'}</p>
        <h1>
          Three layers.
          <br />
          <span>One wallet.</span>
        </h1>
        <p className="lyr-lead">
          Save onchain. Spend over Lightning. Bridge with dollars. One address for all three, open source, served by
          your community.
        </p>
        <div className="lyr-ctas">
          <a className="btn lg primary" href="#download">
            Download for Android
          </a>
          <a className="btn lg glass" href="/webapp">
            Run it for your community
          </a>
        </div>
        <div className="lyr-legend" role="group" aria-label="Layers">
          {LAYERS.map((l, i) => (
            <button key={l.id} data-tone={l.tone} aria-pressed={i === active} onClick={() => pick(i)}>
              <small>{l.net}</small>
              {l.word}
            </button>
          ))}
        </div>
      </div>

      <div className="lyr-stage">
        <ol className="lyr-index">
          {LAYERS.map((l, i) => (
            <li key={l.id} data-tone={l.tone} data-on={i === active}>
              <a href={`#${l.id}`}>
                <b>{l.n}</b>
                {l.word}
                <small>{l.net}</small>
              </a>
            </li>
          ))}
        </ol>
        <Phone active={active} trackRef={track} onTrackScroll={onTrackScroll} onPick={pick} />
      </div>

      <div className="lyr-panels">
        {LAYERS.map((l, i) => (
          <article
            key={l.id}
            id={l.id}
            className="lyr-panel"
            data-tone={l.tone}
            data-i={i}
            data-on={i === active}
            ref={(el) => {
              panels.current[i] = el
            }}
          >
            <div>
              <p className="lyr-eyebrow">
                {l.n} · {l.net}
              </p>
              <h2>
                {l.word}. <span>{l.line}</span>
              </h2>
              <p>{l.body}</p>
              <ul>
                {l.tags.map(([code, name]) => (
                  <li key={code}>
                    <small>{code}</small>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
