import { Terminal, Github, Linkedin, Mail, MessageSquare } from './Icons'

export default function Footer({ data }) {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-[#242424] bg-[#0A0A0A] py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#111111] border border-[#242424] flex items-center justify-center text-[#00FF88]">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-[#F5F5F5]">{data.fullName}</div>
              <div className="text-[11px] text-[#A3A3A3] font-mono">Dev · CyberSec · Maths & CS</div>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex items-center gap-6" aria-label="Navigation footer">
            {[
              { href: '#about', label: 'À propos' },
              { href: '#skills', label: 'Compétences' },
              { href: '#projects', label: 'Projets' },
              { href: '#education', label: 'Parcours' },
              { href: '#contact', label: 'Contact' },
            ].map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-[#A3A3A3] hover:text-[#00FF88] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-2">
            <a
              href={data.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-[#111111] border border-[#242424] flex items-center justify-center text-[#A3A3A3] hover:text-[#00FF88] hover:border-[#00FF88] transition-all"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${data.email}`}
              className="w-9 h-9 rounded-xl bg-[#111111] border border-[#242424] flex items-center justify-center text-[#A3A3A3] hover:text-[#00E5FF] hover:border-[#00E5FF] transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-[#111111] border border-[#242424] flex items-center justify-center text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#F5F5F5] transition-all"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-[#111111] border border-[#242424] flex items-center justify-center text-[#A3A3A3] hover:text-[#00E5FF] hover:border-[#00E5FF] transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-[#242424]/60 text-center">
          <p className="text-xs text-[#A3A3A3] font-mono">
            © {year} {data.fullName}. Tous droits réservés. Développé avec React, Vite & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}
