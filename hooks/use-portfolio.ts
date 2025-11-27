'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchPortfolioCompanies, fetchPortfolioCompany, fetchPortfolioMetrics } from '@/lib/api-client'
import type { IndustryVertical, CompanyStage, PortfolioCompany } from '@/lib/portfolio-data'
import type { PortfolioListResponse, PortfolioMetricsResponse } from '@/lib/api-client'

export function usePortfolioCompanies(params?: {
  industry?: IndustryVertical | 'all'
  stage?: CompanyStage | 'all'
  sortBy?: 'name' | 'revenue' | 'growth' | 'investment'
}) {
  return useQuery<PortfolioListResponse>({
    queryKey: ['portfolio', 'companies', params],
    queryFn: () => fetchPortfolioCompanies(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function usePortfolioCompany(slug: string) {
  return useQuery<PortfolioCompany>({
    queryKey: ['portfolio', 'company', slug],
    queryFn: () => fetchPortfolioCompany(slug),
    enabled: !!slug,
    staleTime: 60 * 60 * 1000, // 1 hour
  })
}

export function usePortfolioMetrics() {
  return useQuery<PortfolioMetricsResponse>({
    queryKey: ['portfolio', 'metrics'],
    queryFn: fetchPortfolioMetrics,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

