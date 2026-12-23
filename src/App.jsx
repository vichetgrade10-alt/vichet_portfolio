import { useScrollEffects } from '@/hooks'
import { Footer, Navbar, ScrollProgress } from '@/components/layout'
import {
  About,
  Achievements,
  Contact,
  Education,
  Hero,
  Projects,
  Skills,
} from '@/components/sections'
import CursorGlow from '@/components/ui/CursorGlow'
import Intro from '@/components/ui/Intro'
import ScrollSpider from '@/components/ui/ScrollSpider'
import WebBurst from '@/components/ui/WebBurst'
import WebDivider from '@/components/ui/WebDivider'

export default function App() {
  useScrollEffects()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Intro />
      <CursorGlow />
      <ScrollProgress />
      <ScrollSpider />
      <WebBurst />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <WebDivider />
        <Education />
        <WebDivider flip />
        <Skills />
        <WebDivider />
        <Projects />
        <WebDivider flip />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
