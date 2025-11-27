'use client'

import { useEffect, useRef, useState } from 'react'
import { Linkedin } from 'lucide-react'

const executives = [
  {
    name: 'Dr. Alexandra Chen',
    title: 'Founder & CEO',
    bio: 'Serial entrepreneur with 20+ years in venture capital and multi-industry portfolio management.',
  },
  {
    name: 'Marcus Thompson',
    title: 'Chief Investment Officer',
    bio: 'Former hedge fund manager with expertise in cross-portfolio synergy development.',
  },
  {
    name: 'Elena Rodriguez',
    title: 'Chief Operating Officer',
    bio: 'Operations expert with track record scaling portfolio companies to unicorn status.',
  },
  {
    name: 'David Kim',
    title: 'Chief Technology Officer',
    bio: 'Tech visionary leading innovation initiatives across our technology vertical.',
  },
]

export function Team() {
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
    /* Distinctive team section */
    <section id="team" ref={sectionRef} className="py-20 sm:py-32 bg-gradient-to-br from-[#FAFCFF] to-[#F0F7FF] relative px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern-dots opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className={`text-xs font-semibold uppercase tracking-[0.12em] text-[#088395] mb-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Executive Leadership
          </p>
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Leadership Team
          </h2>
          <p className={`text-lg text-[#64748B] max-w-2xl mx-auto transition-all duration-1000 delay-200 text-balance leading-relaxed ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Experienced executives driving strategic growth and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {executives.map((exec, index) => (
            <div
              key={exec.name}
              className={`group bg-white/90 backdrop-blur-sm border border-[rgba(8,131,149,0.12)] rounded-xl overflow-hidden transition-all duration-300 hover:border-[#088395] hover:shadow-warm-lg hover:-translate-y-1 relative ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#088395]/5 to-[#F4A261]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="h-48 bg-gradient-to-br from-[rgba(8,131,149,0.1)] via-[rgba(5,191,219,0.05)] to-transparent flex items-center justify-center group-hover:scale-105 transition-transform relative">
                <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-2xl group-hover:bg-gradient-accent transition-all duration-300 shadow-warm">
                  {exec.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <div className="p-6 sm:p-8 relative z-10">
                <h3 className="text-xl font-bold mb-1 text-[#1A1F2E]">{exec.name}</h3>
                <p className="text-sm bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent font-semibold mb-4">{exec.title}</p>
                <p className="text-sm text-[#64748B] mb-4 leading-relaxed">{exec.bio}</p>
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5 text-[#64748B] hover:text-[#088395] transition-colors cursor-pointer hover:scale-110 transform duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
