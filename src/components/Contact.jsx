import { SectionTitle } from './shared'
import { Mail, MessageSquare, Github, Linkedin, ArrowUpRight } from './Icons'

export default function Contact({ data }) {
  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="reveal">
          <SectionTitle
            eyebrow="Me Contacter"
            title="Restons en contact"
            subtitle="Vous avez un projet intéressant, une opportunité technique ou simplement envie d'échanger ?"
          />
        </div>

        {/* Contact Container Card */}
        <div className="reveal">
          <div className="card-cyber rounded-3xl p-8 sm:p-12 border-animated shadow-2xl">

            {/* Status & Intro */}
            <div className="max-w-2xl mx-auto space-y-4 mb-10 text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#050505] border border-[#242424] text-xs font-mono font-semibold text-[#00FF88]">
                <span className="w-2 h-2 rounded-full bg-[#00FF88] pulse-green" aria-hidden="true" />
                <span>{data.status}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5]">
                Démarrons une collaboration
              </h3>
              <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                Je suis ouvert aux discussions et opportunités en développement logiciel, backend et cybersécurité. Contactez-moi directement via WhatsApp, Email ou réseaux.
              </p>
            </div>

            {/* Direct Contact Cards Grid - Centered */}
            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-10">

              {/* WhatsApp Card */}
              <a
                href={data.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-[#050505] border border-[#242424] hover:border-[#00FF88] transition-all flex items-center gap-4 text-left shadow-sm hover:scale-[1.02]"
              >
                <div className="w-12 h-12 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/30 flex items-center justify-center text-[#00FF88] flex-shrink-0 group-hover:bg-[#00FF88] group-hover:text-[#050505] transition-colors">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-[#A3A3A3] font-mono">WhatsApp</div>
                  <div className="text-sm font-bold text-[#F5F5F5] group-hover:text-[#00FF88] transition-colors truncate">
                    {data.whatsapp}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A3A3A3] group-hover:text-[#00FF88] flex-shrink-0" />
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${data.email}`}
                className="group p-5 rounded-2xl bg-[#050505] border border-[#242424] hover:border-[#00E5FF] transition-all flex items-center gap-4 text-left shadow-sm hover:scale-[1.02]"
              >
                <div className="w-12 h-12 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] flex-shrink-0 group-hover:bg-[#00E5FF] group-hover:text-[#050505] transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-[#A3A3A3] font-mono">Email</div>
                  <div className="text-sm font-bold text-[#F5F5F5] group-hover:text-[#00E5FF] transition-colors truncate">
                    {data.email}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A3A3A3] group-hover:text-[#00E5FF] flex-shrink-0" />
              </a>

            </div>

            {/* Divider */}
            <div className="section-divider-cyber max-w-md mx-auto mb-8" />

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={data.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-xl bg-[#00FF88] text-[#050505] font-bold text-sm hover:bg-[#39FF88] transition-all duration-200 glow-cyber hover:scale-105 flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Envoyer un message WhatsApp</span>
              </a>

              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#050505] border border-[#242424] text-[#F5F5F5] font-semibold text-sm hover:border-[#00FF88] hover:text-[#00FF88] transition-all duration-200 flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#050505] border border-[#242424] text-[#F5F5F5] font-semibold text-sm hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all duration-200 flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
