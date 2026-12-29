import type { Metadata } from 'next'
import Hero from '../components/hero/Hero'
import ExperienceRail from '../components/sections/ExperienceRail'
import SelectedWork from '../components/projects/SelectedWork'
import Skills from '../components/sections/Skills'
import Approach from '../components/sections/Approach'
import Experience from '../components/sections/Experience'
import About from '../components/sections/About'
import Contact from '../components/sections/Contact'

export const metadata: Metadata = {
  icons: { icon: '/favicon.svg' },
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Hero />
      <ExperienceRail />
      <SelectedWork />
      <Skills />
      <Approach />
      <Experience />
      <About />
      <Contact />
    </div>
  )
}
