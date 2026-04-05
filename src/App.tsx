import { Architecture } from '@/components/Architecture'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { Nodes } from '@/components/Nodes'
import { Problem } from '@/components/Problem'
import { SiteHeader } from '@/components/SiteHeader'
import { Solution } from '@/components/Solution'
import { Status } from '@/components/Status'
import { useLenis } from '@/hooks/useLenis'

export default function App() {
  useLenis()

  return (
    <div className="noise-overlay min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Problem />
        <Solution />
        <Nodes />
        <Architecture />
        <Status />
      </main>
      <Footer />
    </div>
  )
}

