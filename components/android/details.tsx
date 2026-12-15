'use client'

import React from 'react'
import { EyeOff, Fingerprint, Flame, KeyRound, Mail, ScanLine, Shuffle, type LucideIcon } from 'lucide-react'
import { DownloadButtons, Reveal, SectionHeading } from './shared'

/** Bento card reusing the landing's cursor-following spotlight (.spotlight-card in globals.css). */
const Card = ({
  rgb,
  className = '',
  delay = 0,
  children
}: {
  rgb: string
  className?: string
  delay?: number
  children: React.ReactNode
}) => (
  <Reveal delay={delay} className={className}>
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
        e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
      }}
      onMouseEnter={(e) => e.currentTarget.classList.add('is-hovered')}
      onMouseLeave={(e) => e.currentTarget.classList.remove('is-hovered')}
      className="spotlight-card relative h-full overflow-hidden rounded-3xl border border-white/[0.06] p-6 sm:p-8"
      style={{ '--spotlight-color': rgb } as React.CSSProperties}
    >
      <div className="spotlight-overlay pointer-events-none absolute inset-0 rounded-3xl" />
      <div className="spotlight-border pointer-events-none absolute inset-0 rounded-3xl" />
      <div className="relative flex h-full flex-col">{children}</div>
    </div>
  </Reveal>
)

const CardHead = ({
  icon: Icon,
  color,
  title,
  children
}: {
  icon: LucideIcon
  color: string
  title: string
  children: React.ReactNode
}) => (
  <div>
    <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] ${color}`}>
      <Icon className="h-5 w-5" />
    </div>
    <h3 className="text-xl font-semibold text-white">{title}</h3>
    <p className="mt-2 text-sm text-white/45 leading-relaxed">{children}</p>
  </div>
)

/* ── Scan anything ─────────────────────────────────────────────── */

const formats = [
  { label: 'Lightning invoice', value: 'lnbc25u1p5xkq7…' },
  { label: 'Lightning address', value: 'you@lawallet.io' },
  { label: 'LNURL · LUD-03', value: 'lnurl1dp68gurn…' },
  { label: 'Cashu token', value: 'cashuBo2F0gaJh…' },
  { label: 'Onchain address', value: 'bc1qxy2kgdygjr…' },
  { label: 'Silent Payment', value: 'sp1qqgste7k9hx…' }
]

const QR_SIZE = 21
const qrCells = Array.from({ length: QR_SIZE * QR_SIZE }, (_, n) => [n % QR_SIZE, Math.floor(n / QR_SIZE)])

/** Decorative QR lookalike: real finder patterns, deterministic noise for the rest (changes with `seed`). */
const qrCell = (x: number, y: number, seed: number) => {
  for (const [cx, cy] of [[0, 0], [QR_SIZE - 7, 0], [0, QR_SIZE - 7]]) {
    const dx = x - cx
    const dy = y - cy
    if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) {
      if (dx < 0 || dx > 6 || dy < 0 || dy > 6) return false // quiet ring
      return Math.max(Math.abs(dx - 3), Math.abs(dy - 3)) !== 2
    }
  }
  return (((x * 73856093) ^ (y * 19349663) ^ ((seed + 1) * 83492791)) >>> 0) % 7 < 3
}

const ScanCard = () => {
  const [active, setActive] = React.useState(0)

  React.useEffect(() => {
    const timer = setInterval(() => setActive((v) => (v + 1) % formats.length), 2200)
    return () => clearInterval(timer)
  }, [])

  return (
    <Card rgb="14, 165, 233" className="md:col-span-2">
      <div className="flex h-full flex-col gap-8 sm:flex-row sm:items-center">
        <div className="relative mx-auto h-48 w-48 shrink-0 p-3 sm:mx-0" aria-hidden>
          <div className="grid h-full w-full" style={{ gridTemplateColumns: `repeat(${QR_SIZE}, 1fr)` }}>
            {qrCells.map(([x, y]) => (
              <span
                key={`${x}-${y}`}
                className={`rounded-[1px] transition-colors duration-500 ${
                  qrCell(x, y, active) ? 'bg-white/80' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
          {['left-0 top-0 border-l-2 border-t-2 rounded-tl-xl', 'right-0 top-0 border-r-2 border-t-2 rounded-tr-xl', 'left-0 bottom-0 border-l-2 border-b-2 rounded-bl-xl', 'right-0 bottom-0 border-r-2 border-b-2 rounded-br-xl'].map(
            (corner) => (
              <span key={corner} className={`absolute h-6 w-6 border-lightning_blue ${corner}`} />
            )
          )}
          <span className="absolute inset-x-2 h-0.5 rounded-full bg-lightning_blue shadow-[0_0_14px_3px_rgba(76, 141, 255,0.7)] animate-android-scan" />
        </div>

        <div className="min-w-0 flex-1">
          <CardHead icon={ScanLine} color="text-lightning_blue" title="Scan any QR">
            One scanner for everything bitcoin. Point the camera and LaWallet figures out what it is
            and what to do with it.
          </CardHead>
          <div className="mt-5 flex flex-wrap gap-2">
            {formats.map((format, i) => (
              <span
                key={format.label}
                className={`rounded-full border px-3 py-1 text-xs font-mono transition-all duration-500 ${
                  i === active
                    ? 'border-lightning_blue/60 bg-lightning_blue/15 text-white'
                    : 'border-white/10 text-white/35'
                }`}
              >
                {format.label}
              </span>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 truncate font-mono text-xs text-white/40">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lw-teal animate-pulse" />
            detected
            <span key={active} className="truncate text-lw-teal animate-fade-in">
              {formats[active].value}
            </span>
          </p>
        </div>
      </div>
    </Card>
  )
}

/* ── Small visuals ─────────────────────────────────────────────── */

const logins = [
  { icon: KeyRound, color: 'text-nwc-purple', name: 'Nostr', hint: 'nsec, Amber or new key' },
  { icon: Mail, color: 'text-lightning_blue', name: 'E-mail', hint: 'The familiar way in' },
  { icon: Fingerprint, color: 'text-lw-teal', name: 'Passkey', hint: 'Fingerprint or face' }
]

const silentOutputs = ['bc1p8n4…q2xa', 'bc1pz7d…m0f3', 'bc1pk3w…9ert']

const PayjoinDiagram = () => (
  <svg viewBox="0 0 280 112" className="w-full" aria-hidden>
    <g fill="none" strokeWidth="1.5" strokeDasharray="4 4" className="animate-android-dash">
      <path d="M72 26 C104 26 104 56 128 56" stroke="rgb(38 166 154 / 0.8)" />
      <path d="M72 86 C104 86 104 56 128 56" stroke="rgb(139 92 246 / 0.8)" />
      <path d="M152 56 C176 56 176 26 208 26" stroke="rgb(255 255 255 / 0.3)" />
      <path d="M152 56 C176 56 176 86 208 86" stroke="rgb(255 255 255 / 0.3)" />
    </g>
    <g fontFamily="ui-monospace, monospace" fontSize="10" textAnchor="middle">
      <rect x="8" y="12" width="64" height="28" rx="14" fill="rgb(38 166 154 / 0.15)" stroke="rgb(38 166 154 / 0.5)" />
      <text x="40" y="30" fill="#fff">you</text>
      <rect x="8" y="72" width="64" height="28" rx="14" fill="rgb(139 92 246 / 0.15)" stroke="rgb(139 92 246 / 0.5)" />
      <text x="40" y="90" fill="#fff">receiver</text>
      <rect x="124" y="40" width="32" height="32" rx="8" fill="rgb(255 255 255 / 0.06)" stroke="rgb(255 255 255 / 0.2)" />
      <text x="140" y="60" fill="rgb(255 255 255 / 0.7)">tx</text>
      <rect x="208" y="12" width="64" height="28" rx="14" fill="rgb(255 255 255 / 0.04)" stroke="rgb(255 255 255 / 0.15)" />
      <text x="240" y="30" fill="rgb(255 255 255 / 0.5)">???</text>
      <rect x="208" y="72" width="64" height="28" rx="14" fill="rgb(255 255 255 / 0.04)" stroke="rgb(255 255 255 / 0.15)" />
      <text x="240" y="90" fill="rgb(255 255 255 / 0.5)">???</text>
    </g>
  </svg>
)

export const Details = () => (
  <section id="details" className="scroll-mt-20 py-20 sm:py-28">
    <div className="max-w-6xl mx-auto px-4">
      <SectionHeading
        eyebrow="Under the hood"
        sub="The details that make a wallet feel finished, and the privacy tech most wallets skip."
      >
        Small details. <span className="text-gradient-lightning">Serious bitcoin.</span>
      </SectionHeading>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ScanCard />

        <Card rgb="139, 92, 246" delay={100}>
          <CardHead icon={KeyRound} color="text-nwc-purple" title="Log in your way">
            Nostr native, but nobody has to know what an nsec is to get started.
          </CardHead>
          <ul className="mt-auto space-y-2 pt-6">
            {logins.map((login) => (
              <li
                key={login.name}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
              >
                <login.icon className={`h-5 w-5 shrink-0 ${login.color}`} />
                <span className="text-sm font-medium text-white">{login.name}</span>
                <span className="ml-auto text-right text-xs text-white/35">{login.hint}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card rgb="38, 166, 154">
          <CardHead icon={EyeOff} color="text-lw-teal" title="Silent Payments">
            Share one static address. Every payment lands on a fresh onchain output only you can
            link. Send and receive.
          </CardHead>
          <div className="mt-auto pt-6 font-mono text-xs">
            <span className="inline-block rounded-full border border-lw-teal/40 bg-lw-teal/10 px-3 py-1.5 text-white">
              sp1qqgste7k9hx…
            </span>
            <ul className="ml-4 mt-1 border-l border-dashed border-white/15">
              {silentOutputs.map((output, i) => (
                <li key={output} className="relative pl-5 pt-2">
                  <span className="absolute left-0 top-[1.15rem] w-4 border-t border-dashed border-white/15" />
                  <Reveal delay={300 + i * 200}>
                    <span className="inline-block rounded-full border border-white/10 px-3 py-1 text-white/50">
                      {output}
                    </span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card rgb="247, 147, 26" delay={100}>
          <CardHead icon={Shuffle} color="text-[#f7931a]" title="Pay to Payjoin">
            Sender and receiver both add inputs, so the transaction stops telling chain watchers who
            paid whom.
          </CardHead>
          <div className="mt-auto pt-6">
            <PayjoinDiagram />
          </div>
        </Card>

        <Card rgb="229, 57, 53" delay={200} className="md:col-span-2 lg:col-span-1">
          <CardHead icon={Flame} color="text-lw-coral" title="Disposable NWC">
            Create a throwaway Nostr Wallet Connect string for an app, a bot or a game. Done with it?
            Toss it.
          </CardHead>
          <div className="mt-auto pt-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-black/40 px-4 py-3 font-mono text-xs leading-relaxed text-white/50">
              <span className="text-lw-coral">nostr+walletconnect://</span>
              7c3a9f…e91f?relay=wss://…&amp;secret=
              <span className="text-white/25">••••••••</span>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_3s_ease-in-out_infinite]"
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  </section>
)

export const DownloadCta = () => (
  <section id="download" className="scroll-mt-20 pb-20 sm:pb-28">
    <div className="max-w-4xl mx-auto px-4">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-lw-gold/20 bg-gradient-to-b from-lw-gold/[0.14] via-lw-dark to-lw-dark px-6 py-14 text-center sm:p-16">
          <div aria-hidden className="absolute inset-0 grid-pattern" />
          <div
            aria-hidden
            className="absolute left-1/2 top-0 h-64 w-[36rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-lw-gold/30 blur-[100px]"
          />
          <div className="relative">
            <img
              src="/android/app-icon.svg"
              alt="LaWallet app icon"
              className="mx-auto h-20 w-20 rounded-[1.4rem] shadow-2xl shadow-black/60 ring-1 ring-white/10 animate-float"
            />
            <h2 className="mt-8 text-4xl sm:text-6xl font-black tracking-tight text-white">
              Try it. <span className="text-gradient-teal">Keep it.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-white/50 leading-relaxed">
              LaWallet for Android is free and open source. Install it from Zapstore and be ready to
              pay in minutes.
            </p>
            <DownloadButtons className="mt-10 justify-center" />
            <p className="mt-8 text-xs font-mono text-white/25">
              Android 9+ · MIT licensed · No ads · English &amp; Spanish
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
)
