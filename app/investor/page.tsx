'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-client'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { BubbleBackground } from '@/components/animations'
import { InvestorDashboard } from '@/components/investor-dashboard'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export default function InvestorPortalPage() {
  const { isAuthenticated, isLoading, isInvestor } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/signin')
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] relative">
        <BubbleBackground />
        <Header />
        <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] p-8">
              <CardContent className="space-y-4">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-4 w-96" />
                <Skeleton className="h-64 w-full" />
              </CardContent>
            </Card>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  if (!isAuthenticated || !isInvestor) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] relative">
      <BubbleBackground />
      <Header />
      <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InvestorDashboard />
        </div>
      </div>
      <Footer />
    </main>
  )
}

