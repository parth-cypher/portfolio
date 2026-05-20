import About from '../sections/About'
import Contact from '../sections/Contact'
import Hero from '../sections/Hero'
import Projects from '../sections/Projects'
import Skills from '../sections/Skills'

function Home({ onOpenShowcase }) {
  return (
    <main>
      <Hero onOpenShowcase={onOpenShowcase} />
      <About />
      <Projects onOpenShowcase={onOpenShowcase} />
      <Skills />
      <Contact />
    </main>
  )
}

export default Home
