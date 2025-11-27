'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { BubbleBackground } from '@/components/animations'
import { AcquisitionPipeline } from '@/components/acquisition-pipeline'

export default function AcquisitionsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] relative">
      <BubbleBackground />
      <Header />
      <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AcquisitionPipeline />
        </div>
      </div>
      <Footer />
    </main>
  )
}

