import { useState, useEffect, useRef } from 'react'
import { SectionTitle } from './shared'
import { Code, Layout, Server, Cpu, ShieldCheck, Wrench, ChevronDown } from './Icons'

const ICON_MAP = {
  Code: Code,
  Layout: Layout,
  Server: Server,
  Cpu: Cpu,
  ShieldCheck: ShieldCheck,
  Wrench: Wrench,
}

function SkillBar({ name, level, color, visible }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-xs font-mono">
        <span className="text-[#F5F5F5] font-medium">{name}</span>
        <span className="text-[#00FF88]">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-[#050505] overflow-hidden border border-[#242424]">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: visible ? `${level}%` : '0%',
            backgroundColor: color || '#00FF88',
            boxShadow: `0 0 10px ${color || '#00FF88'}80`,
          }}
        />
      </div>
    </div>
  )
}

function SkillCategory({ cat, visible }) {
  const [expanded, setExpanded] = useState(true)
  const IconComponent = ICON_MAP[cat.iconName] || Code

  return (
    <div className="card-cyber rounded-2xl overflow-hidden text-left">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-5 flex items-center justify-between cursor-pointer hover:bg-[#161616] transition-colors"
      >
        <div className="flex items-center gap-4">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center border"
            style={{
              backgroundColor: `${cat.color}15`,
              borderColor: `${cat.color}30`,
              color: cat.color,
            }}
          >
            <IconComponent className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#F5F5F5]">{cat.category}</h3>
            <p className="text-xs text-[#A3A3A3] font-mono mt-0.5">{cat.items.length} compétences</p>
          </div>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-[#A3A3A3] transition-transform duration-300 ${expanded ? 'rotate-180 text-[#00FF88]' : ''}`}
        />
      </button>

      {/* Expanded items */}
      {expanded && (
        <div className="px-5 pb-5 space-y-3.5 border-t border-[#242424] pt-4">
          {cat.items.map((item) => (
            <SkillBar key={item.name} {...item} color={cat.color} visible={visible && expanded} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function Skills({ data }) {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const allSkills = [
    'C', 'Python', 'Dart', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'React JS',
    'FastAPI', 'REST APIs', 'SQL', 'SQLite', 'Linux', 'Kali Linux', 'Shell / CLI',
    'Git', 'GitHub', 'Postman', 'Vim', 'OWASP', 'CTF', 'Web Security', 'Networking',
  ]

  return (
    <section id="skills" ref={sectionRef} className="relative py-20 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="reveal">
          <SectionTitle
            eyebrow="Compétences Techniques"
            title="Mon Arsenal & Stack"
            subtitle="Les langages, frameworks, outils et concepts que j'utilise au quotidien."
          />
        </div>

        {/* Skill tag cloud - Centered */}
        <div className="reveal flex flex-wrap gap-2.5 justify-center max-w-4xl mx-auto mb-12">
          {allSkills.map((skill) => (
            <span key={skill} className="tag-cyber">
              {skill}
            </span>
          ))}
        </div>

        {/* Skill categories grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 reveal" style={{ '--delay': '0.1s' }}>
          {data.skills.map((cat) => (
            <SkillCategory key={cat.category} cat={cat} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}
