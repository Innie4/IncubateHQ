// API client utilities for portfolio data
import type { PortfolioCompany, IndustryVertical, CompanyStage } from './portfolio-data'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api'

export interface ApiResponse<T> {
  data: T
  error?: string
}

export interface PortfolioListResponse {
  companies: PortfolioCompany[]
  total: number
  filters: {
    industries: IndustryVertical[]
    stages: CompanyStage[]
  }
}

export interface PortfolioMetricsResponse {
  aggregate: {
    totalRevenue: number
    totalEmployees: number
    totalValuation: number
    avgGrowthRate: number
    totalFunding: number
  }
  distributions: {
    industries: Array<{ name: string; value: number }>
    stages: Array<{ name: string; value: number }>
  }
  charts: {
    revenue: Array<{ name: string; revenue: number; valuation: number }>
    growth: Array<{ name: string; growth: number; revenue: number; date: string }>
  }
}

export async function fetchPortfolioCompanies(params?: {
  industry?: IndustryVertical | 'all'
  stage?: CompanyStage | 'all'
  sortBy?: 'name' | 'revenue' | 'growth' | 'investment'
}): Promise<PortfolioListResponse> {
  const searchParams = new URLSearchParams()
  if (params?.industry && params.industry !== 'all') {
    searchParams.set('industry', params.industry)
  }
  if (params?.stage && params.stage !== 'all') {
    searchParams.set('stage', params.stage)
  }
  if (params?.sortBy) {
    searchParams.set('sortBy', params.sortBy)
  }

  const url = `${API_BASE_URL}/portfolio${searchParams.toString() ? `?${searchParams.toString()}` : ''}`
  const response = await fetch(url, {
    next: { revalidate: 300 } // Revalidate every 5 minutes
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch portfolio: ${response.statusText}`)
  }

  return response.json()
}

export async function fetchPortfolioCompany(slug: string): Promise<PortfolioCompany> {
  const response = await fetch(`${API_BASE_URL}/portfolio?slug=${slug}`, {
    next: { revalidate: 3600 } // Revalidate every hour
  })

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Company not found')
    }
    throw new Error(`Failed to fetch company: ${response.statusText}`)
  }

  return response.json()
}

export async function fetchPortfolioMetrics(): Promise<PortfolioMetricsResponse> {
  const response = await fetch(`${API_BASE_URL}/portfolio/metrics`, {
    next: { revalidate: 300 } // Revalidate every 5 minutes
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch metrics: ${response.statusText}`)
  }

  return response.json()
}

