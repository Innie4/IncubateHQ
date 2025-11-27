'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PortfolioDashboard } from '@/components/portfolio-dashboard'
import { BubbleBackground } from '@/components/animations'

export default function PortfolioDashboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] relative">
      <BubbleBackground />
      <Header />
      
      <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent">
              Portfolio Dashboard
            </h1>
            <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
              Real-time metrics and insights across our portfolio companies
            </p>
          </div>

          <PortfolioDashboard />
        </div>
      </div>

      <Footer />
    </main>
  )
}

