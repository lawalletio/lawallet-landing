const COLUMNS = [
  ['Products', [['Webapp', '/webapp'], ['Mobile', '/android'], ['Download', '/download']]],
  ['Build', [['Docs', 'https://docs.lawallet.io'], ['GitHub', 'https://github.com/lawalletio'], ['Brand kit', 'https://lawalletio.github.io/branding/']]],
  ['More', [['X', 'https://x.com/lawalletok'], ['Terms & Privacy', '/legal']]],
] as const

export const Footer = () => (
  <footer className="foot">
    <div>
      <img src="/logos/lawallet.svg" alt="LaWallet" width={110} height={20} />
      <p>Your keys. Your sats.</p>
    </div>
    {COLUMNS.map(([title, links]) => (
      <nav key={title} aria-label={title}>
        <b>{title}</b>
        {links.map(([label, href]) => (
          <a key={label} href={href}>
            {label}
          </a>
        ))}
      </nav>
    ))}
    <small>© {new Date().getFullYear()} LaWallet. Open source, forever.</small>
  </footer>
)
