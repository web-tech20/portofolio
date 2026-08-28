import { useState, useEffect } from 'react'
import { Terminal, Menu, X, MessageSquare, ArrowUpRight } from './Icons'

export default function Navbar({ data }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('hero')

  const links = [
    { href: '#about', label: 'À propos' },
    { href: '#skills', label: 'Compétences' },
    { href: '#projects', label: 'Projets' },
    { href: '#education', label: 'Parcours' },
    { href: '#contact', label: 'Contact' },
  ]

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = ['hero', 'about', 'skills', 'projects', 'education', 'contact']
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-[#050505]/90 backdrop-blur-md border-b border-[#242424]' : 'py-5 bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between">
        {/* Logo — Terminal icon + Noé Zotoglo (No 'NZ' to avoid confusion) */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-3 cursor-pointer text-left"
          aria-label="Noé Zotoglo - Accueil"
        >
          <div className="w-10 h-10 rounded-xl bg-[#111111] border border-[#242424] group-hover:border-[#00FF88] flex items-center justify-center transition-all duration-300 shadow-sm">
            <Terminal className="w-5 h-5 text-[#00FF88] transition-transform group-hover:scale-110" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-[#F5F5F5] text-base tracking-wide group-hover:text-[#00FF88] transition-colors">
              {data.fullName}
            </span>
            <span className="text-[11px] text-[#A3A3A3] font-mono tracking-tight">
              Dev & Cybersecurity
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Navigation principale">
          {links.map((link) => {
            const isActive = active === link.href.replace('#', '')
            return (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#111111] text-[#00FF88] border border-[#00FF88]/30 font-semibold'
                    : 'text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#111111]/60'
                }`}
              >
                {link.label}
              </button>
            )
          })}

          {/* WhatsApp CTA */}
          <a
            href={data.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 px-4 py-2 text-sm font-semibold rounded-xl bg-[#00FF88] text-[#050505] hover:bg-[#39FF88] transition-all duration-200 flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,255,136,0.3)] hover:scale-105"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2.5 rounded-xl bg-[#111111] border border-[#242424] text-[#F5F5F5] hover:border-[#00FF88] transition-all"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-6 h-6 text-[#00FF88]" /> : <Menu className="w-6 h-6 text-[#F5F5F5]" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden mx-4 mt-3 p-4 rounded-2xl bg-[#111111] border border-[#242424] flex flex-col gap-2 shadow-2xl">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                active === link.href.replace('#', '')
                  ? 'bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/20 font-semibold'
                  : 'text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#050505]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <a
            href={data.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-4 py-3 text-sm font-semibold rounded-xl bg-[#00FF88] text-[#050505] flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Contacter sur WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  )
}
