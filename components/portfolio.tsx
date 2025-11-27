'use client'

import { useEffect, useRef, useState, useMemo } from 'react'
import Link from 'next/link'
import { ExternalLink, Filter, X, TrendingUp, DollarSign, Users } from 'lucide-react'
import { portfolioCompanies, getAllIndustries, getAllStages, type IndustryVertical, type CompanyStage, type PortfolioCompany } from '@/lib/portfolio-data'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export function Portfolio() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryVertical | 'all'>('all')
  const [selectedStage, setSelectedStage] = useState<CompanyStage | 'all'>('all')
  const [sortBy, setSortBy] = useState<'name' | 'revenue' | 'growth' | 'investment'>('name')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const filteredAndSortedCompanies = useMemo(() => {
    let filtered = portfolioCompanies

    // Filter by industry
    if (selectedIndustry !== 'all') {
      filtered = filtered.filter(company => company.industry === selectedIndustry)
    }

    // Filter by stage
    if (selectedStage !== 'all') {
      filtered = filtered.filter(company => company.stage === selectedStage)
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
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

    return sorted
  }, [selectedIndustry, selectedStage, sortBy])

  const hasActiveFilters = selectedIndustry !== 'all' || selectedStage !== 'all'

  const clearFilters = () => {
    setSelectedIndustry('all')
    setSelectedStage('all')
  }

  return (
    /* Distinctive portfolio section */
    <section id="portfolio" ref={sectionRef} className="py-20 sm:py-32 bg-gradient-to-br from-[#FAFCFF] to-[#F0F7FF] relative px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern-diagonal opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className={`text-xs font-semibold uppercase tracking-[0.12em] text-[#088395] mb-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Our Companies
          </p>
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Our Portfolio
          </h2>
          <p className={`text-lg text-[#64748B] max-w-2xl mx-auto transition-all duration-1000 delay-200 text-balance leading-relaxed ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Four innovative companies driving transformation across key industries.
          </p>
        </div>

        {/* Filters and Sort */}
        <div className={`mb-8 bg-white/90 backdrop-blur-sm border border-[rgba(8,131,149,0.12)] rounded-xl p-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-[#088395]" />
              <span className="font-semibold text-[#1A1F2E]">Filters</span>
            </div>
            
            <div className="flex flex-wrap gap-4 items-center flex-1 sm:justify-end">
              <Select value={selectedIndustry} onValueChange={(value) => setSelectedIndustry(value as IndustryVertical | 'all')}>
                <SelectTrigger className="w-[180px] border-[rgba(8,131,149,0.2)]">
                  <SelectValue placeholder="Industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Industries</SelectItem>
                  {getAllIndustries().map(industry => (
                    <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedStage} onValueChange={(value) => setSelectedStage(value as CompanyStage | 'all')}>
                <SelectTrigger className="w-[180px] border-[rgba(8,131,149,0.2)]">
                  <SelectValue placeholder="Stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  {getAllStages().map(stage => (
                    <SelectItem key={stage} value={stage}>{stage}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={(value) => setSortBy(value as typeof sortBy)}>
                <SelectTrigger className="w-[180px] border-[rgba(8,131,149,0.2)]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="revenue">Revenue</SelectItem>
                  <SelectItem value="growth">Growth Rate</SelectItem>
                  <SelectItem value="investment">Investment Date</SelectItem>
                </SelectContent>
              </Select>

              {hasActiveFilters && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearFilters}
                  className="border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
                >
                  <X className="w-4 h-4 mr-2" />
                  Clear
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {filteredAndSortedCompanies.map((company, index) => (
            <Link
              key={company.id}
              href={`/portfolio/${company.slug}`}
              className={`group bg-white/90 backdrop-blur-sm border border-[rgba(8,131,149,0.12)] rounded-xl p-8 transition-all duration-300 hover:border-[#088395] hover:shadow-warm-lg hover:-translate-y-1 cursor-pointer relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#088395]/5 to-[#F4A261]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex items-start justify-between mb-4 relative z-10">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent group-hover:from-[#F4A261] group-hover:to-[#E76F51] transition-all duration-300">{company.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className="bg-gradient-to-r from-[rgba(8,131,149,0.1)] to-[rgba(244,162,97,0.1)] border border-[rgba(8,131,149,0.2)] text-[#088395]">
                      {company.industry}
                    </Badge>
                    <Badge variant="outline" className="border-[#F4A261] text-[#F4A261]">
                      {company.stage}
                    </Badge>
                  </div>
                </div>
                <ExternalLink className="w-6 h-6 text-[#64748B] opacity-0 group-hover:opacity-100 transition-all group-hover:text-[#088395] group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <p className="text-[#64748B] leading-relaxed mb-4 relative z-10">{company.description}</p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 relative z-10 pt-4 border-t border-[rgba(8,131,149,0.1)]">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-[#088395] mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm font-bold">${company.performance.revenue}M</span>
                  </div>
                  <p className="text-xs text-[#64748B]">Revenue</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-[#F4A261] mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-bold">{company.performance.growthRate}%</span>
                  </div>
                  <p className="text-xs text-[#64748B]">Growth</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-[#088395] mb-1">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-bold">{company.performance.employees}</span>
                  </div>
                  <p className="text-xs text-[#64748B]">Team</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredAndSortedCompanies.length === 0 && (
          <div className="text-center py-12 bg-white/90 backdrop-blur-sm border border-[rgba(8,131,149,0.12)] rounded-xl">
            <p className="text-[#64748B] mb-4">No companies match your filters.</p>
            <Button
              variant="outline"
              onClick={clearFilters}
              className="border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Dashboard Link */}
        <div className={`mb-12 text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white rounded-xl font-semibold hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">View Portfolio Dashboard</span>
            <ExternalLink className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Link>
        </div>

        {/* Network Visualization */}
        <div className={`mt-16 bg-white/90 backdrop-blur-sm border border-[rgba(8,131,149,0.12)] rounded-xl p-8 sm:p-12 transition-all duration-1000 delay-700 hover:shadow-warm-lg relative overflow-hidden ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[#088395]/10 to-transparent rounded-full blur-3xl"></div>
          <h3 className="text-2xl font-bold mb-6 text-[#1A1F2E] relative z-10">Cross-Portfolio Synergies</h3>
          <p className="text-[#64748B] mb-6 leading-relaxed relative z-10">
            Our portfolio companies create powerful synergies through shared technologies, market intelligence, and strategic partnerships. We actively facilitate collaboration to accelerate growth and innovation across our ecosystem.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
            {['Data Sharing', 'Technology Transfer', 'Market Access', 'Talent Network'].map((synergy) => (
              <div key={synergy} className="bg-gradient-to-br from-[rgba(8,131,149,0.08)] to-[rgba(244,162,97,0.08)] border border-[rgba(8,131,149,0.2)] rounded-lg p-4 text-center text-sm font-medium text-[#64748B] hover:border-[#088395] hover:text-[#088395] hover:shadow-warm transition-all cursor-pointer">
                {synergy}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
