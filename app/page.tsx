import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Homelab from './components/Homelab'
import Stack from './components/Stack'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <a
        href="#work"
        className="label sr-only z-[60] bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Homelab />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
