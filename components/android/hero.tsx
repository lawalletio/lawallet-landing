'use client'

const standards = [
  'Lightning address', 'BOLT11', 'LNURL', 'Nostr Wallet Connect', 'Bolt cards', 'Silent payments', 'Payjoin',
  '₿names', 'PSBT', 'Multisig', 'USDT · Tron', 'USDT · Polygon', 'Bank cash-out', 'Passkeys', 'RBF'
]

export const AndroidStrip = () => (
  <div className="relative py-6 overflow-hidden border-y border-white/[0.04]">
    <div className="animate-marquee marquee-track flex w-max gap-8 pr-8 whitespace-nowrap">
      {[...standards, ...standards].map((item, i) => (
        <span key={i} className="text-sm font-mono text-white/15 flex items-center gap-2">
          <span className="text-lw-gold/30">&#x26A1;</span>
          {item}
        </span>
      ))}
    </div>
  </div>
)
