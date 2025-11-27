'use client'

import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    /* Distinctive hero section with geometric patterns */
    <section className="min-h-screen flex items-center justify-center pt-20 bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      {/* Geometric pattern overlay */}
      <div className="absolute inset-0 bg-pattern-grid opacity-30"></div>
      
      {/* Sophisticated gradient mesh background */}
      <div className="absolute inset-0 bg-gradient-mesh"></div>
      
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-[#088395] to-[#05BFDB] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-morph-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-br from-[#F4A261] to-[#E76F51] rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-morph-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-gradient-to-br from-[#05BFDB] to-[#00D9FF] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-morph-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Logo */}
        <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          <div className="w-32 h-32 mx-auto flex items-center justify-center shadow-warm-lg animate-float">
            <img 
              src="/incubate-logo.png" 
              alt="IncubateHQ Logo" 
              className="w-full h-full object-contain drop-shadow-lg"
            />
          </div>
        </div>

        {/* Main Headline */}
        <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-1000 delay-200 text-[#1A1F2E] ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-balance bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent animate-gradient">
            Nurturing Innovation
          </span>
          <br />
          <span className="bg-gradient-to-r from-[#088395] via-[#05BFDB] to-[#F4A261] bg-clip-text text-transparent animate-gradient" style={{ animationDelay: '1s' }}>
            Across Industries
          </span>
        </h1>

        {/* Subheadline */}
        <p className={`text-lg sm:text-xl text-[#64748B] mb-8 max-w-2xl mx-auto transition-all duration-1000 delay-300 text-balance leading-relaxed ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          IncubateHQ is a Delaware-incorporated parent enterprise strategically managing a diversified portfolio of innovative companies across multiple industries.
        </p>

        <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button className="px-8 py-3 bg-gradient-primary text-white rounded-xl font-semibold hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
            <span className="relative z-10">Explore Portfolio</span>
            <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          <button className="px-8 py-3 border-2 border-[#088395] text-[#088395] rounded-xl font-semibold hover:bg-[#088395] hover:text-white transition-all duration-300 hover:shadow-warm">
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-3 gap-4 sm:gap-8 mb-16 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-white/80 backdrop-blur-xl border border-[rgba(8,131,149,0.15)] rounded-xl p-4 sm:p-6 hover:border-[#088395] hover:shadow-warm transition-all duration-300 hover:-translate-y-1 group">
            <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent group-hover:from-[#F4A261] group-hover:to-[#E76F51] transition-all duration-300">4</div>
            <div className="text-xs sm:text-sm text-[#64748B] mt-2">Portfolio Companies</div>
          </div>
          <div className="bg-white/80 backdrop-blur-xl border border-[rgba(8,131,149,0.15)] rounded-xl p-4 sm:p-6 hover:border-[#088395] hover:shadow-warm transition-all duration-300 hover:-translate-y-1 group" style={{ transitionDelay: '100ms' }}>
            <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent group-hover:from-[#F4A261] group-hover:to-[#E76F51] transition-all duration-300">6+</div>
            <div className="text-xs sm:text-sm text-[#64748B] mt-2">Industry Verticals</div>
          </div>
          <div className="bg-white/80 backdrop-blur-xl border border-[rgba(8,131,149,0.15)] rounded-xl p-4 sm:p-6 hover:border-[#088395] hover:shadow-warm transition-all duration-300 hover:-translate-y-1 group" style={{ transitionDelay: '200ms' }}>
            <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent group-hover:from-[#F4A261] group-hover:to-[#E76F51] transition-all duration-300">$B+</div>
            <div className="text-xs sm:text-sm text-[#64748B] mt-2">Combined Revenue</div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className={`flex justify-center transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <ChevronDown className="animate-scroll text-[#088395]" size={32} />
        </div>
      </div>
    </section>
  )
}
