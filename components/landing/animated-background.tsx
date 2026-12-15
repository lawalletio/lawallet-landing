'use client'

import React from 'react'

// The three layers' symbols, each with its own drift speed and tilt.
// ponytail: copied from @lawallet/branding/symbols/svg into public/symbols (importing them from the package gave no URL); re-copy if the kit redraws them.
const LAYER_SYMBOLS = [
  { src: '/symbols/onchain.svg', tone: 'btc', speed: -0.05, tilt: -12 },
  { src: '/symbols/lightning.svg', tone: 'ln', speed: -0.11, tilt: 8 },
  { src: '/symbols/dollars.svg', tone: 'usdt', speed: -0.07, tilt: -6 },
] as const

/** Giant symbols behind the page, drifting with the scroll: the @ by default, the three layers on the wallet page. */
export const AnimatedBackground = ({ layers = false }: { layers?: boolean }) => {
  const root = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = [...(root.current?.children ?? [])] as HTMLElement[]
    const on = () => {
      const y = window.scrollY
      items.forEach((el) => {
        const speed = Number(el.dataset.speed ?? -0.08)
        const tilt = Number(el.dataset.tilt ?? -10)
        el.style.transform = `translateY(${y * speed}px) rotate(${tilt + y * 0.003}deg) scale(${1 + y * 0.00005})`
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <div className={layers ? 'at-bg at-layers' : 'at-bg'} ref={root} aria-hidden>
      {layers ? (
        LAYER_SYMBOLS.map((s) => (
          <i
            key={s.tone}
            data-tone={s.tone}
            data-speed={s.speed}
            data-tilt={s.tilt}
            style={{ WebkitMaskImage: `url(${s.src})`, maskImage: `url(${s.src})` }}
          />
        ))
      ) : (
        <span>@</span>
      )}
    </div>
  )
}
