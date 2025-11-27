'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { Menu, X, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'About', href: '#about', icon: '✨' },
  { label: 'Portfolio', href: '#portfolio', icon: '🎨' },
  { label: 'News', href: '/news', icon: '📰' },
  { label: 'Careers', href: '/careers', icon: '💼' },
  { label: 'Synergies', href: '/synergies', icon: '🔗' },
  { label: 'Acquisitions', href: '/acquisitions', icon: '📈' },
  { label: 'Analytics', href: '/analytics', icon: '📊' },
  { label: 'Team', href: '#team', icon: '👥' },
  { label: 'Contact', href: '#contact', icon: '📧' },
]

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationFrameRef = useRef<number>()
  const blobRef = useRef<HTMLDivElement>(null)
  const navItemRefs = useRef<(HTMLAnchorElement | null)[]>([])

  const handleNavClick = () => {
    setMobileMenuOpen(false)
  }

  // Magnetic effect with 3D tilt
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    const item = navItemRefs.current[index]
    if (!item) return

    const rect = item.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    // Magnetic pull (items move toward cursor)
    const moveX = x * 0.15
    const moveY = y * 0.15

    // 3D tilt effect
    const rotateX = (y / rect.height) * 10
    const rotateY = (x / rect.width) * -10

    item.style.transform = `translate(${moveX}px, ${moveY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`
    item.style.transition = 'none'

    // Create particles
    if (Math.random() > 0.7) {
      particlesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        life: 0,
        maxLife: 30 + Math.random() * 20,
      })
    }

    setHoveredIndex(index)
  }, [])

  const handleMouseLeave = useCallback((index: number) => {
    const item = navItemRefs.current[index]
    if (item) {
      item.style.transform = ''
      item.style.transition = 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)'
    }
    setHoveredIndex(null)
  }, [])

  // Animate particles
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.style.position = 'fixed'
    canvas.style.top = '0'
    canvas.style.left = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.pointerEvents = 'none'
    canvas.style.zIndex = '100'
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    document.body.appendChild(canvas)

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.life++
        particle.vy += 0.1 // gravity

        const alpha = Math.max(0, Math.min(1, 1 - particle.life / particle.maxLife))
        const size = Math.max(0.5, 2 * alpha) // Ensure minimum size to prevent negative radius

        // Only draw if particle is still visible and has valid size
        if (alpha > 0 && size > 0) {
          ctx.save()
          ctx.globalAlpha = alpha
          ctx.fillStyle = `hsl(${45 + Math.sin(particle.life * 0.1) * 10}, 100%, ${60 + alpha * 20}%)`
          ctx.beginPath()
          ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }

        return particle.life < particle.maxLife && particle.y < canvas.height && alpha > 0
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationFrameRef.current!)
      window.removeEventListener('resize', handleResize)
      document.body.removeChild(canvas)
    }
  }, [])

  // Animate morphing blob
  useEffect(() => {
    if (!blobRef.current || hoveredIndex === null) return

    const activeItem = navItemRefs.current[hoveredIndex]
    if (!activeItem) return

    const updateBlob = () => {
      if (!blobRef.current || !activeItem) return

      const rect = activeItem.getBoundingClientRect()
      const navRect = navRef.current?.getBoundingClientRect()
      if (!navRect) return

      const x = rect.left + rect.width / 2 - navRect.left
      const y = rect.top + rect.height / 2 - navRect.top
      const width = rect.width + 20
      const height = rect.height + 10

      blobRef.current.style.left = `${x - width / 2}px`
      blobRef.current.style.top = `${y - height / 2}px`
      blobRef.current.style.width = `${width}px`
      blobRef.current.style.height = `${height}px`
    }

    updateBlob()
    const interval = setInterval(updateBlob, 16)
    return () => clearInterval(interval)
  }, [hoveredIndex])

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => {
        // Only use querySelector for hash links (e.g., #about), not paths (e.g., /news)
        if (!item.href.startsWith('#')) {
          return null
        }
        const element = document.querySelector(item.href)
        return element ? { element, href: item.href } : null
      }).filter(Boolean) as Array<{ element: Element; href: string }>

      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        const rect = section.element.getBoundingClientRect()
        if (rect.top <= 100) {
          const index = navItems.findIndex((item) => item.href === section.href)
          setActiveIndex(index)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-[20px] border-b border-[rgba(8,131,149,0.12)] shadow-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo with magnetic effect */}
            <Link 
              href="#" 
              className="flex items-center gap-3 group relative"
              onMouseMove={(e) => {
                const logo = e.currentTarget
                const rect = logo.getBoundingClientRect()
                const x = e.clientX - rect.left - rect.width / 2
                const y = e.clientY - rect.top - rect.height / 2
                logo.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = ''
              }}
            >
              <div className="w-10 h-10 relative overflow-hidden group-hover:scale-110 transition-transform duration-300 rounded-lg">
                <img 
                  src="/incubate-logo.png" 
                  alt="IncubateHQ Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-lg text-[#1A1F2E] hidden sm:inline bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent group-hover:from-[#088395] group-hover:via-[#F4A261] group-hover:to-[#088395] transition-all duration-300 animate-gradient">
                IncubateHQ
              </span>
            </Link>

            {/* Navigation with mind-blowing effects */}
            <nav 
              ref={navRef}
              className="hidden md:flex items-center gap-2 relative"
              style={{ perspective: '1000px' }}
            >
              {/* Morphing gradient blob background */}
              <div
                ref={blobRef}
                className={cn(
                  "absolute rounded-full bg-gradient-to-r from-[#088395]/20 via-[#05BFDB]/30 to-[#F4A261]/20 blur-xl transition-all duration-500 ease-out",
                  hoveredIndex !== null ? "opacity-100 scale-100" : "opacity-0 scale-95"
                )}
                style={{
                  filter: 'blur(20px)',
                  transform: hoveredIndex !== null ? 'scale(1.2)' : 'scale(0.8)',
                }}
              />

              {/* Animated gradient underline */}
              <div
                className={cn(
                  "absolute bottom-0 h-0.5 bg-gradient-to-r from-transparent via-[#088395] to-transparent transition-all duration-500 ease-out",
                  hoveredIndex !== null || activeIndex !== null ? "opacity-100" : "opacity-0"
                )}
                style={{
                  left: hoveredIndex !== null && navItemRefs.current[hoveredIndex]
                    ? `${navItemRefs.current[hoveredIndex]!.offsetLeft}px`
                    : activeIndex !== null && navItemRefs.current[activeIndex]
                    ? `${navItemRefs.current[activeIndex]!.offsetLeft}px`
                    : '0px',
                  width: hoveredIndex !== null && navItemRefs.current[hoveredIndex]
                    ? `${navItemRefs.current[hoveredIndex]!.offsetWidth}px`
                    : activeIndex !== null && navItemRefs.current[activeIndex]
                    ? `${navItemRefs.current[activeIndex]!.offsetWidth}px`
                    : '0px',
                }}
              />

              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  ref={(el) => { navItemRefs.current[index] = el }}
                  href={item.href}
                  className={cn(
                    "group relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300",
                    "text-[#64748B] hover:text-[#1A1F2E]",
                    "before:absolute before:inset-0 before:rounded-lg before:bg-gradient-to-r before:from-[#088395]/10 before:via-[#05BFDB]/20 before:to-[#F4A261]/10 before:opacity-0 before:transition-opacity before:duration-300",
                    "hover:before:opacity-100",
                    activeIndex === index && "text-[#088395]",
                    hoveredIndex === index && "text-[#1A1F2E]"
                  )}
                  onClick={handleNavClick}
                  onMouseMove={(e) => handleMouseMove(e, index)}
                  onMouseLeave={() => handleMouseLeave(index)}
                  style={{
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="text-xs opacity-70 group-hover:opacity-100 transition-opacity">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  
                  {/* Glow effect */}
                  <div className={cn(
                    "absolute inset-0 rounded-lg opacity-0 blur-md transition-opacity duration-300",
                    "bg-gradient-to-r from-[#088395]/30 via-[#05BFDB]/30 to-[#F4A261]/30",
                    hoveredIndex === index && "opacity-100"
                  )} />
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <button 
                className="relative px-6 py-2 bg-gradient-primary text-white rounded-xl font-semibold overflow-hidden group hover:shadow-warm-lg transition-all duration-300"
                onMouseMove={(e) => {
                  const btn = e.currentTarget
                  const rect = btn.getBoundingClientRect()
                  const x = e.clientX - rect.left
                  const y = e.clientY - rect.top
                  btn.style.setProperty('--x', `${x}px`)
                  btn.style.setProperty('--y', `${y}px`)
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles size={14} className="group-hover:rotate-180 transition-transform duration-500" />
                  Inquire
                </span>
                <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div 
                  className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle 80px at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.3), transparent)`,
                  }}
                />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-[#1A1F2E] relative"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className={cn(
                "absolute inset-0 rounded-lg bg-[#088395]/20 opacity-0 transition-opacity duration-300",
                mobileMenuOpen && "opacity-100"
              )} />
              <span className="relative z-10">
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </span>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-[rgba(8,131,149,0.12)] py-4 space-y-1">
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "block px-4 py-3 text-sm font-medium rounded-lg mx-2 transition-all duration-300",
                    "text-[#64748B] hover:text-[#1A1F2E] hover:bg-[#088395]/10",
                    activeIndex === index && "text-[#088395] bg-[#088395]/10"
                  )}
                  onClick={handleNavClick}
                >
                  <span className="flex items-center gap-2">
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                </a>
              ))}
              <button className="w-[calc(100%-1rem)] mx-2 mt-4 px-4 py-3 bg-gradient-primary text-white rounded-xl font-semibold hover:shadow-warm-lg transition-all flex items-center justify-center gap-2">
                <Sparkles size={14} />
                Inquire
              </button>
            </div>
          )}
        </div>
      </header>
    </>
  )
}
