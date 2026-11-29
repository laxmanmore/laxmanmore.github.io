import { MotionConfig } from 'motion/react'
import Background from './components/Background'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Recognition from './components/Recognition'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <Nav />
      <main className="relative">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Recognition />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
