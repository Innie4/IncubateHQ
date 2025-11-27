'use client'

import { useEffect, useRef, useState } from 'react'
import { Zap, Layers, Target, Shield } from 'lucide-react'
import { MilestoneTimeline } from '@/components/milestone-timeline'
import { ROICalculator } from '@/components/roi-calculator'

const values = [
  {
    icon: Zap,
    title: 'Innovation-Driven',
    description: 'Pushing boundaries and embracing cutting-edge technologies across all portfolio companies.',
  },
  {
    icon: Layers,
    title: 'Strategic Integration',
    description: 'Leveraging synergies between companies to accelerate growth and create new opportunities.',
  },
  {
    icon: Target,
    title: 'Focused Growth',
    description: 'Disciplined approach to scaling businesses with sustainable, long-term value creation.',
  },
  {
    icon: Shield,
    title: 'Trust & Governance',
    description: 'Maintaining the highest standards of corporate governance and stakeholder trust.',
  },
]

export function About() {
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
    /* Distinctive design with geometric patterns */
    <section id="about" ref={sectionRef} className="py-20 sm:py-32 bg-white relative px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-pattern-dots opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header - 8px grid spacing */}
        <div className="text-center mb-16">
          <p className={`text-xs font-semibold uppercase tracking-[0.12em] text-[#088395] mb-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            About Us
          </p>
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            About IncubateHQ
          </h2>
          <p className={`text-lg text-[#64748B] max-w-2xl mx-auto transition-all duration-1000 delay-200 text-balance leading-relaxed ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            A Delaware-incorporated parent enterprise stewarding a diversified portfolio of innovative companies with strategic focus on sustainable growth and cross-portfolio synergies.
          </p>
        </div>

        {/* Mission Statement */}
        <div className={`bg-gradient-to-br from-[#F0F7FF] to-[#E8F4FF] backdrop-blur-md border border-[rgba(8,131,149,0.15)] rounded-xl p-8 sm:p-12 mb-16 transition-all duration-1000 delay-300 hover:border-[#088395] hover:shadow-warm-lg hover:-translate-y-1 relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#088395]/10 to-transparent rounded-full blur-3xl"></div>
          <h3 className="text-2xl font-bold mb-4 text-[#1A1F2E] relative z-10">Our Mission</h3>
          <p className="text-lg text-[#64748B] leading-relaxed relative z-10">
            To nurture exceptional companies and entrepreneurs through strategic capital allocation, operational excellence, and collaborative value creation across a diversified portfolio spanning multiple industries.
          </p>
        </div>

        {/* Values Grid - 8px gap spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <div
                key={value.title}
                className={`bg-white border border-[rgba(8,131,149,0.12)] rounded-xl p-8 transition-all duration-300 hover:border-[#088395] hover:shadow-warm hover:-translate-y-1 group relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#088395]/5 to-[#F4A261]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Icon className="w-12 h-12 text-[#088395] mb-4 group-hover:text-[#F4A261] transition-colors duration-300 relative z-10" />
                <h3 className="text-xl font-bold mb-2 text-[#1A1F2E] relative z-10">{value.title}</h3>
                <p className="text-[#64748B] leading-relaxed relative z-10">{value.description}</p>
              </div>
            )
          })}
        </div>

        {/* Milestone Timeline & ROI Calculator */}
        <div className={`mt-16 grid md:grid-cols-2 gap-8 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div>
            <h3 className="text-2xl font-bold mb-6 text-[#1A1F2E]">Corporate Milestones</h3>
            <MilestoneTimeline />
          </div>
          <div>
            <ROICalculator />
          </div>
        </div>

        {/* Delaware Badge */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="inline-block bg-gradient-to-r from-[rgba(8,131,149,0.1)] to-[rgba(244,162,97,0.1)] border border-[rgba(8,131,149,0.3)] rounded-full px-6 py-3 backdrop-blur-sm">
            <span className="text-sm font-semibold bg-gradient-to-r from-[#088395] to-[#F4A261] bg-clip-text text-transparent">
              ✓ Delaware Incorporated | Fully Licensed & Compliant
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
