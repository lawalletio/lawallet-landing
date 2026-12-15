import type { Metadata } from 'next'
import {
  AnimatedBackground,
  DeploySection,
  FeaturesSection,
  FlowSection,
  Footer,
  Header,
  OpenSourceSection,
  RoadmapSection,
  TechStrip,
  WaitlistSection,
} from '@/components/landing'

export const metadata: Metadata = {
  title: 'LaWallet Webapp — Lightning addresses for everyone',
  description:
    'The open-source Lightning + Nostr platform for communities: Lightning addresses on your domain, Nostr identities, a backoffice for many users. Runs on Umbrel, Start9, Docker or Vercel.',
}

export default function WebappPage() {
  return (
    <div className="relative min-h-screen w-full">
      <AnimatedBackground />
      <Header />
      <main>
        <section className="page-head" data-tone="ln">
          <p className="eyebrow">{'// Webapp · for communities'}</p>
          <h1>
            Lightning addresses
            <br />
            <span>for everyone.</span>
          </h1>
          <p className="lead">
            Connect your domain, run it on your own node, and give every member a Lightning address, a wallet and a
            Nostr identity.
          </p>
          <div className="ctas">
            <a className="btn lg primary" href="#waitlist-section">
              Join the waitlist
            </a>
            <a className="btn lg glass" href="#deploy">
              Run it on your node
            </a>
          </div>
        </section>
        <TechStrip />
        <FeaturesSection />
        <DeploySection />
        <FlowSection />
        <OpenSourceSection />
        <RoadmapSection />
        <WaitlistSection />
      </main>
      <Footer />
    </div>
  )
}
