'use client'

import { useEffect, useState } from 'react'

interface Bubble {
  id: number
  size: number
  left: number
  duration: number
  delay: number
  drift: number
  color: string
}

interface Crawler {
  id: number
  top: number
  left: number
  duration: number
  delay: number
  direction: 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'up' | 'down'
  path: 'straight' | 'zigzag' | 'diagonal'
}

const bubbleColors = [
  'rgba(8, 131, 149, 0.15)',    // deep teal
  'rgba(5, 191, 219, 0.12)',    // bright cyan
  'rgba(244, 162, 97, 0.1)',    // warm gold
  'rgba(231, 111, 81, 0.1)',    // coral
  'rgba(0, 217, 255, 0.12)',    // electric cyan
]

export function BubbleBackground() {
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Create 10-12 bubbles - only on client to avoid hydration mismatch
    const newBubbles: Bubble[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      size: 20 + Math.random() * 100, // 20px to 120px
      left: Math.random() * 100, // 0% to 100%
      duration: 20 + Math.random() * 20, // 20-40 seconds
      delay: Math.random() * 5, // 0-5 seconds
      drift: (Math.random() - 0.5) * 100, // -50px to 50px horizontal drift
      color: bubbleColors[Math.floor(Math.random() * bubbleColors.length)],
    }))

    setBubbles(newBubbles)
  }, [])

  if (!mounted) return null

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="absolute rounded-full blur-xl"
          style={{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            left: `${bubble.left}%`,
            bottom: '-120px',
            background: `radial-gradient(circle, ${bubble.color} 0%, transparent 70%)`,
            animation: `bubbleFloat ${bubble.duration}s ease-in-out infinite`,
            animationDelay: `${bubble.delay}s`,
            '--bubble-drift': `${bubble.drift}px`,
            willChange: 'transform',
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

function CrawlerShape({ crawler }: { crawler: Crawler }) {
  const [isPaused, setIsPaused] = useState(false)

  // Determine animation based on direction and path
  const getAnimationStyle = () => {
    let animationName: string
    let positionStyle: React.CSSProperties = {}

    switch (crawler.direction) {
      case 'right':
        positionStyle = { left: '-50px', top: `${crawler.top}%` }
        animationName = crawler.path === 'zigzag' ? 'crawlZigzag' : 'crawl'
        break
      case 'left':
        positionStyle = { right: '-50px', top: `${crawler.top}%` }
        animationName = crawler.path === 'zigzag' ? 'crawlZigzagReverse' : 'crawlReverse'
        break
      case 'top-left':
        positionStyle = { left: `${crawler.left}%`, bottom: '-50px' }
        animationName = 'crawlDiagonalTopLeft'
        break
      case 'top-right':
        positionStyle = { right: `${crawler.left}%`, bottom: '-50px' }
        animationName = 'crawlDiagonalTopRight'
        break
      case 'bottom-left':
        positionStyle = { left: `${crawler.left}%`, top: '-50px' }
        animationName = 'crawlDiagonalBottomLeft'
        break
      case 'bottom-right':
        positionStyle = { right: `${crawler.left}%`, top: '-50px' }
        animationName = 'crawlDiagonalBottomRight'
        break
      case 'up':
        positionStyle = { left: `${crawler.left}%`, bottom: '-50px' }
        animationName = 'crawlUp'
        break
      case 'down':
        positionStyle = { left: `${crawler.left}%`, top: '-50px' }
        animationName = 'crawlDown'
        break
      default:
        animationName = 'crawl'
    }

    return {
      ...positionStyle,
      animationName: animationName,
      animationDuration: `${crawler.duration}s`,
      animationTimingFunction: 'linear',
      animationDelay: `${crawler.delay}s`,
      animationIterationCount: 'infinite',
      animationPlayState: isPaused ? 'paused' : 'running',
      willChange: 'transform',
      transform: isPaused ? 'rotate(-5deg)' : 'rotate(0deg)',
      transition: isPaused ? 'transform 0.1s ease-in-out' : 'none',
    } as React.CSSProperties
  }

  return (
    <div
      className="absolute cursor-pointer"
      style={getAnimationStyle()}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Ant-like shape */}
      <div className="relative">
        {/* Body segments */}
        <div className="w-2 h-2 bg-[#088395] rounded-full absolute" style={{ left: '0px', top: '0px' }} />
        <div className="w-2.5 h-2.5 bg-[#05BFDB] rounded-full absolute" style={{ left: '4px', top: '-1px' }} />
        <div className="w-2 h-2 bg-[#F4A261] rounded-full absolute" style={{ left: '8px', top: '0px' }} />
        
        {/* Tiny legs */}
        <div className="absolute w-0.5 h-1.5 bg-[#088395] rounded-full" style={{ left: '2px', top: '3px', transform: 'rotate(-30deg)' }} />
        <div className="absolute w-0.5 h-1.5 bg-[#05BFDB] rounded-full" style={{ left: '6px', top: '3px', transform: 'rotate(30deg)' }} />
        <div className="absolute w-0.5 h-1.5 bg-[#F4A261] rounded-full" style={{ left: '8px', top: '3px', transform: 'rotate(-30deg)' }} />
      </div>
    </div>
  )
}

export function CrawlingElements() {
  const [crawlers, setCrawlers] = useState<Crawler[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Create 7 crawling elements with random directions - only on client to avoid hydration mismatch
    const directions: Crawler['direction'][] = [
      'left', 'right', 'top-left', 'top-right', 
      'bottom-left', 'bottom-right', 'up', 'down'
    ]
    
    const paths: Crawler['path'][] = ['straight', 'zigzag', 'diagonal']
    
    const newCrawlers: Crawler[] = Array.from({ length: 7 }, (_, i) => {
      const direction = directions[Math.floor(Math.random() * directions.length)]
      const path = paths[Math.floor(Math.random() * paths.length)]
      
      return {
        id: i,
        top: 10 + Math.random() * 80, // 10% to 90% from top
        left: 10 + Math.random() * 80, // 10% to 90% from left
        duration: 15 + Math.random() * 15, // 15-30 seconds
        delay: Math.random() * 15, // 0-15 seconds
        direction,
        path,
      }
    })

    setCrawlers(newCrawlers)
  }, [])

  if (!mounted) return null

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-30"
      aria-hidden="true"
    >
      {crawlers.map((crawler) => (
        <CrawlerShape key={crawler.id} crawler={crawler} />
      ))}
    </div>
  )
}

