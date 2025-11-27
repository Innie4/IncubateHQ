import { NextRequest, NextResponse } from 'next/server'
import { portfolioCompanies, getCompanyBySlug, getAllIndustries, getAllStages } from '@/lib/portfolio-data'
import type { IndustryVertical, CompanyStage } from '@/lib/portfolio-data'

// Rate limiting map (in production, use Redis)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()
const RATE_LIMIT_WINDOW = 60 * 1000 // 1 minute
const RATE_LIMIT_MAX = 100 // 100 requests per minute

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
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': new Date(Date.now() + RATE_LIMIT_WINDOW).toISOString()
        }
      }
    )
  }

  // Parse query parameters
  const searchParams = request.nextUrl.searchParams
  const industry = searchParams.get('industry') as IndustryVertical | null
  const stage = searchParams.get('stage') as CompanyStage | null
  const slug = searchParams.get('slug')
  const sortBy = searchParams.get('sortBy') || 'name'

  // Get single company by slug
  if (slug) {
    const company = getCompanyBySlug(slug)
    if (!company) {
      return NextResponse.json(
        { error: 'Company not found' },
        { status: 404 }
      )
    }
    return NextResponse.json(company, {
      headers: {
        'X-RateLimit-Remaining': rateLimit.remaining.toString(),
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
      }
    })
  }

  // Filter companies
  let filtered = [...portfolioCompanies]

  if (industry && industry !== 'all') {
    filtered = filtered.filter(c => c.industry === industry)
  }

  if (stage && stage !== 'all') {
    filtered = filtered.filter(c => c.stage === stage)
  }

  // Sort
  filtered.sort((a, b) => {
    switch (sortBy) {
      case 'revenue':
        return b.performance.revenue - a.performance.revenue
      case 'growth':
        return b.performance.growthRate - a.performance.growthRate
      case 'investment':
        return new Date(b.investmentDate).getTime() - new Date(a.investmentDate).getTime()
      case 'name':
      default:
        return a.name.localeCompare(b.name)
    }
  })

  return NextResponse.json(
    {
      companies: filtered,
      total: filtered.length,
      filters: {
        industries: getAllIndustries(),
        stages: getAllStages()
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

