'use client'

import { Suspense, lazy } from 'react'
import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { BubbleBackground, CrawlingElements } from '@/components/animations'

// Lazy load heavy components for better performance
const IncubateCon = lazy(() => import('@/components/incubate-con').then(mod => ({ default: mod.IncubateCon })))
const About = lazy(() => import('@/components/about').then(mod => ({ default: mod.About })))
const Portfolio = lazy(() => import('@/components/portfolio').then(mod => ({ default: mod.Portfolio })))
const Verticals = lazy(() => import('@/components/verticals').then(mod => ({ default: mod.Verticals })))
const Team = lazy(() => import('@/components/team').then(mod => ({ default: mod.Team })))
const Contact = lazy(() => import('@/components/contact').then(mod => ({ default: mod.Contact })))
const Footer = lazy(() => import('@/components/footer').then(mod => ({ default: mod.Footer })))

// Loading fallback component
const SectionLoader = () => (
  <div className="py-20 flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-[#088395] border-t-transparent rounded-full animate-spin"></div>
  </div>
)

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] relative" suppressHydrationWarning>
      <BubbleBackground />
      <CrawlingElements />
      <Header />
      <Hero />
      <Suspense fallback={<SectionLoader />}>
        <IncubateCon />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <About />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Portfolio />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Verticals />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Team />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Contact />
      </Suspense>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </main>
  )
}
