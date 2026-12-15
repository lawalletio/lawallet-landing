'use client'

import React from 'react'
import { Github, Menu } from 'lucide-react'

const LINKS = [
  ['Webapp', '/webapp'],
  ['Mobile', '/android'],
  ['Docs', 'https://docs.lawallet.io'],
] as const

export const Header = () => {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const links = LINKS.map(([label, href]) => (
    <a key={label} href={href}>
      {label}
    </a>
  ))

  return (
    <header className="top" data-scrolled={scrolled}>
      <a href="/" className="top-logo">
        <img src="/logos/lawallet.svg" alt="LaWallet" width={121} height={22} />
      </a>
      <nav className="top-nav">{links}</nav>
      <a className="top-gh" href="https://github.com/lawalletio/" target="_blank" rel="noopener noreferrer" aria-label="LaWallet on GitHub">
        <Github />
      </a>
      <a className="btn sm primary" href="/android#download">
        Download
      </a>
      {/* phones: the same links in a native disclosure, no script needed */}
      <details className="top-menu">
        <summary aria-label="Menu">
          <Menu />
        </summary>
        <nav>{links}</nav>
      </details>
    </header>
  )
}
