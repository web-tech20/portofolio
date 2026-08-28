import { useState } from 'react'
import { SectionTitle } from './shared'
import { Github, ExternalLink, Code2, FolderGit2, Shield, Server, Terminal } from './Icons'

const TYPE_ICONS = {
  Frontend: Code2,
  Backend: Server,
  Security: Shield,
  Systems: Terminal,
}

function ProjectCard({ project }) {
  const IconComp = TYPE_ICONS[project.type] || FolderGit2

  return (
    <article className="card-cyber rounded-2xl overflow-hidden p-6 flex flex-col justify-between text-left group">
      <div>
        {/* Header tag & links */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#050505] border border-[#242424] text-[#00FF88]">
            <IconComp className="w-3.5 h-3.5 text-[#00FF88]" />
            <span>{project.type}</span>
          </div>

          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#050505] border border-[#242424] flex items-center justify-center text-[#A3A3A3] hover:text-[#00FF88] hover:border-[#00FF88] transition-all"
                aria-label={`Code source sur GitHub`}
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.link && project.link !== '#' && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#050505] border border-[#242424] flex items-center justify-center text-[#A3A3A3] hover:text-[#00FF88] hover:border-[#00FF88] transition-all"
                aria-label={`Voir le projet`}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Title & description */}
        <h3 className="text-lg font-bold text-[#F5F5F5] mb-2 group-hover:text-[#00FF88] transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-[#A3A3A3] leading-relaxed mb-6">
          {project.description}
        </p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-[#242424]">
        {project.tags.map((tag) => (
          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#050505] border border-[#242424] text-[#A3A3A3]">
            #{tag}
          </span>
        ))}
      </div>
    </article>
  )
}

export default function Projects({ data }) {
  const [filter, setFilter] = useState('Tous')
  const types = ['Tous', ...new Set(data.projects.map(p => p.type))]
  const filtered = filter === 'Tous' ? data.projects : data.projects.filter(p => p.type === filter)

  return (
    <section id="projects" className="relative py-20 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="reveal">
          <SectionTitle
            eyebrow="Projets & Expérimentations"
            title="Code & Open Source"
            subtitle="Une sélection de projets, APIs, scripts et défis techniques réalisés."
          />
        </div>

        {/* Filter buttons - Centered */}
        <div className="reveal flex flex-wrap gap-2 justify-center mb-10">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-200 cursor-pointer ${
                filter === t
                  ? 'bg-[#00FF88] text-[#050505] shadow-[0_0_12px_rgba(0,255,136,0.3)]'
                  : 'bg-[#111111] border border-[#242424] text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#00FF88]/40'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6 reveal">
          {filtered.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {/* GitHub Visit CTA */}
        <div className="mt-12 text-center reveal">
          <a
            href={data.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#111111] border border-[#242424] text-[#F5F5F5] font-semibold text-sm hover:border-[#00FF88] hover:text-[#00FF88] transition-all duration-300 hover:scale-105 shadow-md"
          >
            <Github className="w-5 h-5 text-[#00FF88]" />
            <span>Visiter mon GitHub — github.com/web-tech20</span>
            <ExternalLink className="w-4 h-4 text-[#A3A3A3]" />
          </a>
        </div>
      </div>
    </section>
  )
}
