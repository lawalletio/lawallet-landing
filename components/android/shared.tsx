'use client'

import React from 'react'
import { ArrowRight, Download, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useScrollAnimation } from '@/components/landing/hooks'

export const ZAPSTORE_URL = 'https://zapstore.dev/apps/io.lawallet.wallet'
export const GITHUB_URL = 'https://github.com/lawalletio/android-wallet'

/** Fades + slides its children in the first time they scroll into view. */
export const Reveal = ({
  children,
  className = '',
  delay = 0
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) => {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export const SectionHeading = ({
  eyebrow,
  children,
  sub
}: {
  eyebrow: string
  children: React.ReactNode
  sub?: string
}) => (
  <Reveal className="text-center mb-14 sm:mb-16">
    <span className="inline-block text-xs font-mono tracking-widest uppercase text-lw-teal mb-4">
      {`// ${eyebrow}`}
    </span>
    <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">{children}</h2>
    {sub && <p className="mt-4 text-white/40 max-w-xl mx-auto leading-relaxed">{sub}</p>}
  </Reveal>
)

export const AndroidIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M17.6 9.48l1.84-3.18a.38.38 0 10-.66-.38l-1.86 3.22A11.4 11.4 0 0012 8.1c-1.77 0-3.42.38-4.92 1.04L5.22 5.92a.38.38 0 10-.66.38L6.4 9.48A10.8 10.8 0 001 18h22a10.8 10.8 0 00-5.4-8.52zM7 15.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm10 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
  </svg>
)

/** Primary "Download on Zapstore" + secondary "source" buttons, same styling as the landing hero CTAs. */
export const DownloadButtons = ({ className = '' }: { className?: string }) => (
  <div className={`flex flex-col sm:flex-row gap-3 items-center ${className}`}>
    <Button
      asChild
      size="lg"
      className="group relative overflow-hidden px-8 py-5 rounded-full bg-lw-gold hover:bg-lw-gold text-black font-bold tracking-wide transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] animate-cta-glow"
    >
      <a href={ZAPSTORE_URL} target="_blank" rel="noopener noreferrer">
        <span className="relative z-10 inline-flex items-center">
          <Download className="h-4 w-4 mr-2" />
          Download on Zapstore
          <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -skew-x-12 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-[900ms] ease-out bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
      </a>
    </Button>
    <Button
      asChild
      size="lg"
      className="px-7 py-5 rounded-full bg-transparent border border-lw-gold/30 text-lw-gold hover:bg-lw-gold/[0.06] hover:border-lw-gold/70 font-mono tracking-tight transition-all duration-300"
    >
      <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
        <Github className="mr-2 h-4 w-4" />
        <span className="text-lw-gold/50 mr-1.5">&gt;</span>
        view source
      </a>
    </Button>
  </div>
)
