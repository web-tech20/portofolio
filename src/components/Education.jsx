import { SectionTitle } from './shared'
import { GraduationCap, Award, Trophy, BookOpen, GitBranch, CheckCircle2 } from './Icons'

const ICON_MAP = {
  Trophy: Trophy,
  BookOpen: BookOpen,
  GitBranch: GitBranch,
}

function TimelineItem({ item, isLast }) {
  return (
    <div className="flex gap-5 text-left">
      {/* Timeline line & icon */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-xl bg-[#050505] border border-[#00FF88]/40 flex items-center justify-center text-[#00FF88] flex-shrink-0 shadow-[0_0_10px_rgba(0,255,136,0.15)]">
          <GraduationCap className="w-5 h-5" />
        </div>
        {!isLast && <div className="w-0.5 flex-1 bg-[#242424] my-2" />}
      </div>

      {/* Item details */}
      <div className="pb-8 flex-1">
        <div className="card-cyber rounded-2xl p-5 border border-[#242424]">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
            <div>
              <h3 className="text-base font-bold text-[#F5F5F5]">{item.degree}</h3>
              <p className="text-xs font-mono text-[#00E5FF] mt-0.5">{item.school}</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-[#00FF88] bg-[#050505] border border-[#242424]">
              {item.period}
            </span>
          </div>

          <p className="text-xs text-[#A3A3A3] leading-relaxed mb-3">{item.description}</p>

          {item.focus && item.focus.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.focus.map((f) => (
                <span key={f} className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#050505] border border-[#242424] text-[#A3A3A3]">
                  {f}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ActivityCard({ activity }) {
  const IconComp = ICON_MAP[activity.iconName] || Trophy

  return (
    <div className="card-cyber rounded-2xl p-5 border border-[#242424] text-left space-y-3">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#050505] border border-[#00E5FF]/40 flex items-center justify-center text-[#00E5FF] flex-shrink-0">
          <IconComp className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-[#F5F5F5]">{activity.title}</h3>
          <p className="text-xs text-[#A3A3A3] mt-1 leading-relaxed">{activity.description}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {activity.areas.map((area) => (
          <span key={area} className="tag-cyber">
            <CheckCircle2 className="w-3 h-3 text-[#00FF88]" />
            {area}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Education({ data }) {
  return (
    <section id="education" className="relative py-20 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="reveal">
          <SectionTitle
            eyebrow="Formation & Activités"
            title="Parcours Académique"
            subtitle="Une solide rigueur scientifique en mathématiques et informatique, enrichie par des défis pratiques."
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Timeline */}
          <div className="reveal">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#00FF88] mb-6 text-left flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Diplômes & Cursus</span>
            </h3>
            <div className="space-y-0">
              {data.education.map((item, i) => (
                <TimelineItem key={item.degree} item={item} isLast={i === data.education.length - 1} />
              ))}
            </div>
          </div>

          {/* Activities */}
          <div className="reveal space-y-4" style={{ '--delay': '0.1s' }}>
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#00E5FF] mb-6 text-left flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              <span>Engagement & Apprentissage</span>
            </h3>
            {data.activities.map((activity) => (
              <ActivityCard key={activity.title} activity={activity} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
