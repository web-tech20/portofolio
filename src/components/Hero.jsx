import { useEffect, useRef, useState } from 'react'
import {
  Shield,
  Code2,
  Terminal,
  Cpu,
  Github,
  Mail,
  MessageSquare,
  ArrowDown,
  Sparkles,
  ExternalLink,
  CheckCircle2
} from './Icons'

const TYPING_WORDS = [
  'logiciels sécurisés.',
  'systèmes robustes.',
  'solutions backend.',
  'architectures web.',
]

function useTyping(words, speed = 80, pause = 2000) {
  const [display, setDisplay] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIdx]
    let timeout

    if (!deleting && charIdx <= word.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed)
    } else if (!deleting && charIdx > word.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setWordIdx(i => (i + 1) % words.length)
    }

    setDisplay(word.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return display
}

export default function Hero({ data }) {
  const canvasRef = useRef(null)
  const typed = useTyping(TYPING_WORDS)

  // Cyber Green Particle Canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.r = Math.random() * 1.5 + 0.5
        this.alpha = Math.random() * 0.4 + 0.1
        this.color = Math.random() > 0.4 ? '#00FF88' : '#00E5FF'
      }
      update() {
        this.x += this.vx
        this.y += this.vy
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset()
      }
      draw() {
        ctx.save()
        ctx.globalAlpha = this.alpha
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    for (let i = 0; i < 70; i++) particles.push(new Particle())

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 90) {
            ctx.save()
            ctx.globalAlpha = (1 - dist / 90) * 0.06
            ctx.strokeStyle = '#00FF88'
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full text-center">
        <div className="grid lg:grid-cols-12 gap-12 items-center text-center lg:text-left">

          {/* Main Info (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-xs font-semibold text-[#00FF88] uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#00FF88] pulse-green" aria-hidden="true" />
              <span>{data.status}</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F5F5F5] leading-tight">
              Je construis des{' '}
              <span className="gradient-text-cyber block mt-1">
                {typed}
              </span>
              <span className="typing-cursor" aria-hidden="true" />
            </h1>

            {/* Subheadline */}
            <p className="text-base md:text-lg text-[#A3A3A3] leading-relaxed max-w-2xl">
              {data.subheadline}
            </p>

            {/* Learning Tags */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              <span className="text-xs text-[#A3A3A3] font-mono mr-1">Apprentissage actuel:</span>
              {data.currentlyLearning.map(item => (
                <span key={item} className="tag-cyber">
                  <Sparkles className="w-3 h-3 text-[#00E5FF]" />
                  {item}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-4 w-full">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3.5 rounded-xl bg-[#00FF88] text-[#050505] font-bold text-sm hover:bg-[#39FF88] transition-all duration-200 glow-cyber hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <Code2 className="w-4 h-4" />
                <span>Explorer mes projets</span>
              </button>

              <a
                href={data.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#111111] border border-[#242424] text-[#F5F5F5] font-semibold text-sm hover:border-[#00FF88] hover:text-[#00FF88] transition-all duration-200 flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#00FF88]" />
                <span>WhatsApp (+229 0156443287)</span>
              </a>

              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3.5 rounded-xl bg-[#111111] border border-[#242424] text-[#A3A3A3] font-semibold text-sm hover:border-[#242424] hover:text-[#F5F5F5] transition-all duration-200 flex items-center gap-2"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            </div>

            {/* Key Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 w-full max-w-xl">
              {data.about.stats.map(s => (
                <div key={s.label} className="p-3 rounded-xl bg-[#111111] border border-[#242424] text-center">
                  <div className="text-xl font-bold text-[#00FF88]">{s.value}</div>
                  <div className="text-[11px] text-[#A3A3A3] mt-0.5 font-medium">{s.label}</div>
                </div>
              ))}
            </div>

          </div>

          {/* Profile Photo & Cyber Card (5 cols) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <HeroProfileCard data={data} />
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
          <span className="text-[11px] font-mono text-[#A3A3A3] uppercase tracking-widest">Faire défiler</span>
          <ArrowDown className="w-4 h-4 text-[#00FF88] animate-bounce" />
        </div>
      </div>
    </section>
  )
}

function HeroProfileCard({ data }) {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      <div className="card-cyber rounded-3xl p-6 text-center space-y-5 border-animated">

        {/* User Photo */}
        <div className="relative mx-auto w-36 h-44 rounded-2xl overflow-hidden border-2 border-[#00FF88]/40 shadow-xl group">
          <img
            src={data.profilePhoto}
            alt={data.fullName}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-[10px] text-[#39FF88] font-mono px-2 py-1 rounded bg-[#050505]/70 backdrop-blur">
            <span>FAST UAC</span>
            <CheckCircle2 className="w-3 h-3 text-[#00FF88]" />
          </div>
        </div>

        {/* User Info */}
        <div>
          <h2 className="text-xl font-extrabold text-[#F5F5F5]">{data.fullName}</h2>
          <p className="text-xs font-mono text-[#00E5FF] mt-1">Maths & Informatique (L2)</p>
          <p className="text-xs text-[#A3A3A3] mt-0.5">Passionné de CyberSécurité & Backend</p>
        </div>

        {/* Quick Contact Links */}
        <div className="flex flex-col gap-2 pt-1 text-left">
          <a
            href={data.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#050505] border border-[#242424] text-[#00FF88] text-xs font-mono hover:border-[#00FF88] transition-all"
          >
            <MessageSquare className="w-4 h-4 text-[#00FF88] flex-shrink-0" />
            <span className="truncate">{data.whatsapp}</span>
            <ExternalLink className="w-3 h-3 ml-auto flex-shrink-0 opacity-60" />
          </a>

          <a
            href={`mailto:${data.email}`}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#050505] border border-[#242424] text-[#F5F5F5] text-xs font-mono hover:border-[#00FF88] transition-all"
          >
            <Mail className="w-4 h-4 text-[#00E5FF] flex-shrink-0" />
            <span className="truncate">{data.email}</span>
          </a>
        </div>

        {/* Floating Icons */}
        <div className="flex justify-center gap-3 pt-1 border-t border-[#242424]">
          <div className="w-9 h-9 rounded-xl bg-[#050505] border border-[#242424] flex items-center justify-center text-[#00FF88]">
            <Shield className="w-4 h-4" />
          </div>
          <div className="w-9 h-9 rounded-xl bg-[#050505] border border-[#242424] flex items-center justify-center text-[#00E5FF]">
            <Terminal className="w-4 h-4" />
          </div>
          <div className="w-9 h-9 rounded-xl bg-[#050505] border border-[#242424] flex items-center justify-center text-[#39FF88]">
            <Cpu className="w-4 h-4" />
          </div>
        </div>

      </div>
    </div>
  )
}
