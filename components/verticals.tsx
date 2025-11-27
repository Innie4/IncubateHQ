'use client'

import { useEffect, useRef, useState } from 'react'
import { Cpu, Stethoscope, TrendingUp, Zap, Users, Leaf } from 'lucide-react'

const verticals = [
  {
    icon: Cpu,
    title: 'Technology',
    description: 'Software, platforms, and enterprise solutions shaping the digital future.',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare',
    description: 'Medical technology and wellness solutions improving patient outcomes.',
  },
  {
    icon: TrendingUp,
    title: 'Finance',
    description: 'Fintech, investment platforms, and financial innovation.',
  },
  {
    icon: Zap,
    title: 'Manufacturing',
    description: 'Industrial automation and advanced manufacturing solutions.',
  },
  {
    icon: Users,
    title: 'Consumer',
    description: 'Direct-to-consumer platforms and lifestyle innovations.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Green technologies and sustainable business solutions.',
  },
]

export function Verticals() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    /* Distinctive verticals section */
    <section id="verticals" ref={sectionRef} className="py-20 sm:py-32 bg-white relative px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern-grid opacity-15"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className={`text-xs font-semibold uppercase tracking-[0.12em] text-[#088395] mb-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Our Focus
          </p>
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Industry Verticals
          </h2>
          <p className={`text-lg text-[#64748B] max-w-2xl mx-auto transition-all duration-1000 delay-200 text-balance leading-relaxed ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Strategic focus across multiple high-growth industries with diverse market opportunities.
          </p>
        </div>

        {/* Verticals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {verticals.map((vertical, index) => {
            const Icon = vertical.icon
            return (
              <div
                key={vertical.title}
                className={`group bg-gradient-to-br from-[#F0F7FF] to-[#E8F4FF] border border-[rgba(8,131,149,0.12)] rounded-xl p-6 sm:p-8 transition-all duration-300 hover:border-[#088395] hover:shadow-warm-lg hover:-translate-y-1 relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${300 + index * 75}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#088395]/5 to-[#F4A261]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="p-3 rounded-lg bg-gradient-to-br from-[#088395]/10 to-[#05BFDB]/10 w-fit mb-4 group-hover:from-[#088395]/20 group-hover:to-[#05BFDB]/20 transition-all">
                  <Icon className="w-12 h-12 text-[#088395] group-hover:text-[#F4A261] group-hover:scale-110 transition-all duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#1A1F2E] relative z-10">{vertical.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed relative z-10">{vertical.description}</p>
              </div>
            )
          })}
        </div>

        {/* Diversification Chart */}
        <div className={`mt-16 bg-white/90 backdrop-blur-sm border border-[rgba(8,131,149,0.12)] rounded-xl p-8 sm:p-12 transition-all duration-1000 delay-700 hover:shadow-warm-lg relative overflow-hidden ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[#088395]/10 to-transparent rounded-full blur-3xl"></div>
          <h3 className="text-2xl font-bold mb-8 text-[#1A1F2E] relative z-10">Portfolio Diversification</h3>
          <div className="space-y-6 relative z-10">
            {['Technology', 'Healthcare', 'Finance', 'Consumer'].map((vertical, idx) => (
              <div key={vertical}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-[#1A1F2E]">{vertical}</span>
                  <span className="text-[#64748B] text-sm">{25 + idx * 5}%</span>
                </div>
                <div className="h-2 bg-[rgba(8,131,149,0.1)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-primary rounded-full transition-all duration-1000"
                    style={{ width: `${25 + idx * 5}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
