'use client'

import { useEffect, useRef, useState } from 'react'
import { Calendar, Sparkles } from 'lucide-react'

export function IncubateCon() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="incubate-con"
      className="relative min-h-[70vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-20 sm:py-32"
      style={{
        background: 'linear-gradient(135deg, #088395 0%, #05BFDB 25%, #F4A261 50%, #E76F51 75%, #088395 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 15s ease infinite',
      }}
    >
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Coming Soon Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#088395] via-[#05BFDB] to-[#F4A261] rounded-full shadow-warm-lg mb-6 animate-pulse-glow">
            <Sparkles className="w-5 h-5 text-white" />
            <span className="text-white font-bold text-lg tracking-wide">COMING SOON</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Main Title */}
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-6 text-white drop-shadow-lg">
            INCUBATE-CON
          </h2>
          
          {/* Subtitle */}
          <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-4 text-white/95 drop-shadow-md">
            A Gathering of Innovators & Creators
          </p>
          
          {/* Details */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-8 text-white/90">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span className="text-lg sm:text-xl">Three Times a Year</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-white/50" />
            <span className="text-lg sm:text-xl">Getting Better Every Time</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </section>
  )
}

