import { useEffect } from 'react'
import './index.css'
import { data } from './data'
import { useReveal } from './components/shared'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

function StarParticles() {
  useEffect(() => {
    let lastTime = 0
    const cooldown = 90

    const spawn = (x, y) => {
      const star = document.createElement('div')
      star.className = 'star-particle'
      star.style.left = x + 'px'
      star.style.top = y + 'px'
      star.style.width = (4 + Math.random() * 4) + 'px'
      star.style.height = star.style.width
      const colors = ['#00FF88', '#00E5FF', '#39FF88']
      star.style.background = colors[Math.floor(Math.random() * colors.length)]
      document.body.appendChild(star)
      setTimeout(() => star.remove(), 500)
    }

    const onMove = (e) => {
      const now = Date.now()
      if (now - lastTime < cooldown) return
      lastTime = now
      spawn(e.clientX, e.clientY)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return null
}

export default function App() {
  useReveal()

  return (
    <>
      <StarParticles />

      {/* Cyber Background Orbs */}
      <div className="orb-cyber-1" aria-hidden="true" />
      <div className="orb-cyber-2" aria-hidden="true" />

      <Navbar data={data} />

      <main className="relative z-10 space-y-4">
        <Hero data={data} />

        <div className="section-divider-cyber max-w-4xl mx-auto" />

        <About data={data} />

        <div className="section-divider-cyber max-w-4xl mx-auto" />

        <Skills data={data} />

        <div className="section-divider-cyber max-w-4xl mx-auto" />

        <Projects data={data} />

        <div className="section-divider-cyber max-w-4xl mx-auto" />

        <Education data={data} />

        <div className="section-divider-cyber max-w-4xl mx-auto" />

        <Contact data={data} />
      </main>

      <Footer data={data} />
    </>
  )
}
