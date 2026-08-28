import { SectionTitle } from './shared'
import { GraduationCap, Target, Compass, MessageSquare, ExternalLink, CheckCircle2 } from './Icons'

export default function About({ data }) {
  return (
    <section id="about" className="relative py-20 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="reveal">
          <SectionTitle
            eyebrow="À propos"
            title="Mon profil & parcours"
            subtitle="Mathématiques, développement logiciel et cybersécurité — mes piliers techniques."
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">

          {/* Left: Bio text */}
          <div className="lg:col-span-3 space-y-6 reveal text-left">
            <div className="space-y-4 text-base text-[#A3A3A3] leading-relaxed">
              {data.about.paragraphs.map((p, i) => (
                <p key={i}>
                  {i === 0 ? (
                    <span className="text-lg font-semibold text-[#F5F5F5] leading-snug block mb-2">
                      {p}
                    </span>
                  ) : p}
                </p>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {data.about.stats.map((s) => (
                <div key={s.label} className="card-cyber rounded-2xl p-4 text-center">
                  <div className="text-xl font-extrabold text-[#00FF88]">{s.value}</div>
                  <div className="text-[11px] text-[#A3A3A3] mt-1 font-medium">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Quick Contact Buttons */}
            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href={data.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-[#00FF88] text-[#050505] text-sm font-bold hover:bg-[#39FF88] transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Discuter sur WhatsApp</span>
              </a>
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl card-cyber text-[#F5F5F5] text-sm font-semibold hover:border-[#00FF88] transition-all flex items-center gap-2"
              >
                <span>Accéder au GitHub</span>
                <ExternalLink className="w-4 h-4 text-[#A3A3A3]" />
              </a>
            </div>
          </div>

          {/* Right: Feature cards */}
          <div className="lg:col-span-2 space-y-4 reveal" style={{ '--delay': '0.1s' }}>
            {/* Education card */}
            <div className="card-cyber rounded-2xl p-5 space-y-3 text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/20 flex items-center justify-center text-[#00FF88]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#F5F5F5]">Licence Mathématiques & Informatique</div>
                  <div className="text-xs text-[#00E5FF] font-mono">FAST — Université d'Abomey-Calavi</div>
                </div>
              </div>
              <p className="text-xs text-[#A3A3A3] leading-relaxed">
                Algorithmes, structures de données, calcul scientifique et logique de programmation.
              </p>
            </div>

            {/* Currently learning */}
            <div className="card-cyber rounded-2xl p-5 space-y-3 text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center text-[#00E5FF]">
                  <Compass className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-[#F5F5F5]">Apprentissage continu</div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {data.currentlyLearning.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-[#A3A3A3]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF88] flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Objectif */}
            <div className="card-cyber rounded-2xl p-5 border-l-4 border-l-[#00FF88] text-left">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#00FF88]/10 flex items-center justify-center text-[#00FF88]">
                  <Target className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-[#F5F5F5]">Mon Objectif</div>
              </div>
              <p className="text-xs text-[#A3A3A3] leading-relaxed">
                Devenir un ingénieur logiciel accompli avec une expertise approfondie en cybersécurité pour concevoir des systèmes à la fois <span className="text-[#00FF88] font-semibold">utiles, performants et sécurisés</span>.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
