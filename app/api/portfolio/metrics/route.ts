import { NextRequest, NextResponse } from 'next/server'
import { portfolioCompanies } from '@/lib/portfolio-data'

// Rate limiting map
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()
const RATE_LIMIT_WINDOW = 60 * 1000
const RATE_LIMIT_MAX = 100

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown'
  return ip
}

function checkRateLimit(request: NextRequest): { allowed: boolean; remaining: number } {
  const key = getRateLimitKey(request)
  const now = Date.now()
  const record = rateLimitMap.get(key)

  if (!record || now > record.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW })
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 }
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0 }
  }

  record.count++
  return { allowed: true, remaining: RATE_LIMIT_MAX - record.count }
}

export async function GET(request: NextRequest) {
  // Rate limiting
  const rateLimit = checkRateLimit(request)
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { 
        status: 429,
        headers: {
          'Retry-After': '60',
          'X-RateLimit-Remaining': '0'
        }
      }
    )
  }

  // Calculate aggregate metrics
  const totalRevenue = portfolioCompanies.reduce((sum, company) => sum + company.performance.revenue, 0)
  const totalEmployees = portfolioCompanies.reduce((sum, company) => sum + company.performance.employees, 0)
  const totalValuation = portfolioCompanies.reduce((sum, company) => sum + company.performance.valuation, 0)
  const avgGrowthRate = portfolioCompanies.reduce((sum, company) => sum + company.performance.growthRate, 0) / portfolioCompanies.length
  const totalFunding = portfolioCompanies.reduce((sum, company) => sum + company.performance.fundingRaised, 0)

  // Industry distribution
  const industryMap = new Map<string, number>()
  portfolioCompanies.forEach(company => {
    const count = industryMap.get(company.industry) || 0
    industryMap.set(company.industry, count + 1)
  })

  // Stage distribution
  const stageMap = new Map<string, number>()
  portfolioCompanies.forEach(company => {
    const count = stageMap.get(company.stage) || 0
    stageMap.set(company.stage, count + 1)
  })

  // Revenue data
  const revenueData = portfolioCompanies.map(company => ({
    name: company.name,
    revenue: company.performance.revenue,
    valuation: company.performance.valuation
  }))

  // Growth data
  const growthData = portfolioCompanies
    .sort((a, b) => new Date(a.investmentDate).getTime() - new Date(b.investmentDate).getTime())
    .map(company => ({
      name: company.name,
      growth: company.performance.growthRate,
      revenue: company.performance.revenue,
      date: new Date(company.investmentDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
    }))

  return NextResponse.json(
    {
      aggregate: {
        totalRevenue,
        totalEmployees,
        totalValuation,
        avgGrowthRate,
        totalFunding
      },
      distributions: {
        industries: Array.from(industryMap.entries()).map(([name, value]) => ({ name, value })),
        stages: Array.from(stageMap.entries()).map(([name, value]) => ({ name, value }))
      },
      charts: {
        revenue: revenueData,
        growth: growthData
      }
    },
    {
      headers: {
        'X-RateLimit-Remaining': rateLimit.remaining.toString(),
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600'
      }
    }
  )
}

