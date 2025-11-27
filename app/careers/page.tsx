'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { BubbleBackground } from '@/components/animations'
import { CareersPlatform } from '@/components/careers-platform'

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] relative">
      <BubbleBackground />
      <Header />
      <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <CareersPlatform />
        </div>
      </div>
      <Footer />
    </main>
  )
}

