import { Nav } from './components/Nav'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Expertise } from './sections/Expertise'
import { Capabilities, Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Services } from './sections/Services'
import { Testimonials } from './sections/Testimonials'

export function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Capabilities />
        <About />
        <Experience />
        <Expertise />
        <Projects />
        <Services />
        <Testimonials />
      </main>
      <Contact />
    </>
  )
}
