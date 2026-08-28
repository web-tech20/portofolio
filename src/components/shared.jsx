import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center space-y-3 mb-14 max-w-3xl mx-auto">
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#00FF88] bg-[#00FF88]/10 border border-[#00FF88]/20">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-[#A3A3A3] leading-relaxed max-w-2xl mx-auto">{subtitle}</p>
      )}
      <div className="section-divider-cyber max-w-xs mx-auto mt-6" />
    </div>
  )
}
