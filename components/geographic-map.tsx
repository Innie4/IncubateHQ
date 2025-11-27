'use client'

import { portfolioCompanies } from '@/lib/portfolio-data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function GeographicMap() {
  // Group companies by location
  const companiesByLocation = portfolioCompanies.reduce((acc, company) => {
    const key = `${company.location.city}, ${company.location.state}`
    if (!acc[key]) {
      acc[key] = []
    }
    acc[key].push(company)
    return acc
  }, {} as Record<string, typeof portfolioCompanies>)

  return (
    <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
      <CardHeader>
        <CardTitle>Geographic Distribution</CardTitle>
        <CardDescription>Portfolio companies by location</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {Object.entries(companiesByLocation).map(([location, companies]) => (
            <div key={location} className="flex items-start gap-4 p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#088395] to-[#05BFDB] rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-[#1A1F2E] mb-2">{location}</h4>
                <div className="flex flex-wrap gap-2">
                  {companies.map((company) => (
                    <Badge
                      key={company.id}
                      className="bg-gradient-to-r from-[rgba(8,131,149,0.1)] to-[rgba(244,162,97,0.1)] border border-[rgba(8,131,149,0.2)] text-[#088395]"
                    >
                      {company.name}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm text-[#64748B] mt-2">
                  {companies.length} {companies.length === 1 ? 'company' : 'companies'} • {companies[0].location.country}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Summary Stats */}
        <div className="mt-6 pt-6 border-t border-[rgba(8,131,149,0.1)]">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-[#64748B] mb-1">Total Locations</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
                {Object.keys(companiesByLocation).length}
              </p>
            </div>
            <div>
              <p className="text-sm text-[#64748B] mb-1">Countries</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-[#F4A261] to-[#E76F51] bg-clip-text text-transparent">
                {new Set(portfolioCompanies.map(c => c.location.country)).size}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

