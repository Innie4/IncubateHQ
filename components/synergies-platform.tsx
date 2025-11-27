'use client'

import { useState } from 'react'
import { portfolioCompanies } from '@/lib/portfolio-data'
import { Users, Database, ShoppingCart, BookOpen, ArrowRight, Search } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'

const synergyCategories = [
  {
    id: 'talent',
    name: 'Talent Network',
    icon: Users,
    description: 'Shared talent pool and mobility across portfolio companies',
    resources: [
      { name: 'Engineering Talent Pool', companies: ['Slate', 'Indexed', 'Hooti'], status: 'Active' },
      { name: 'Marketing Expertise', companies: ['Hooti', 'Resconate'], status: 'Active' },
      { name: 'Data Science Team', companies: ['Slate', 'Indexed'], status: 'Active' },
    ],
  },
  {
    id: 'data',
    name: 'Data Sharing',
    icon: Database,
    description: 'Shared data infrastructure and analytics capabilities',
    resources: [
      { name: 'Customer Analytics Platform', companies: ['Slate', 'Indexed'], status: 'Active' },
      { name: 'Market Intelligence Database', companies: ['All'], status: 'Active' },
      { name: 'Performance Metrics Dashboard', companies: ['All'], status: 'Active' },
    ],
  },
  {
    id: 'procurement',
    name: 'Bulk Purchasing',
    icon: ShoppingCart,
    description: 'Coordinated procurement for cost savings',
    resources: [
      { name: 'Cloud Infrastructure', companies: ['Slate', 'Indexed', 'Hooti'], status: 'Active' },
      { name: 'Software Licenses', companies: ['All'], status: 'Active' },
      { name: 'Marketing Tools', companies: ['Hooti', 'Resconate'], status: 'Active' },
    ],
  },
  {
    id: 'knowledge',
    name: 'Knowledge Sharing',
    icon: BookOpen,
    description: 'Best practices and lessons learned across companies',
    resources: [
      { name: 'Engineering Best Practices', companies: ['Slate', 'Indexed'], status: 'Active' },
      { name: 'Go-to-Market Strategies', companies: ['Hooti', 'Resconate'], status: 'Active' },
      { name: 'Compliance Frameworks', companies: ['Indexed', 'Resconate'], status: 'Active' },
    ],
  },
]

export function SynergiesPlatform() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredCategories = synergyCategories.filter((category) => {
    if (selectedCategory && category.id !== selectedCategory) return false
    if (!searchQuery) return true
    return (
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.resources.some((r) =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    )
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent">
          Cross-Portfolio Synergies
        </h1>
        <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
          Leveraging shared resources, knowledge, and capabilities across our portfolio companies
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748B]" />
          <Input
            placeholder="Search synergies and resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-[rgba(8,131,149,0.2)] focus:border-[#088395]"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={selectedCategory === null ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(null)}
            className={selectedCategory === null ? 'bg-gradient-primary text-white' : 'border-[rgba(8,131,149,0.2)] text-[#088395]'}
          >
            All
          </Button>
          {synergyCategories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.id)}
              className={selectedCategory === category.id ? 'bg-gradient-primary text-white' : 'border-[rgba(8,131,149,0.2)] text-[#088395]'}
            >
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Synergy Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCategories.map((category) => {
          const Icon = category.icon
          return (
            <Card
              key={category.id}
              className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
            >
              <CardHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#088395] to-[#F4A261] rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl">{category.name}</CardTitle>
                    <CardDescription className="mt-1">{category.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.resources.map((resource, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <p className="font-semibold text-[#1A1F2E]">{resource.name}</p>
                        <Badge className="bg-[rgba(8,131,149,0.1)] text-[#088395] border-[rgba(8,131,149,0.2)]">
                          {resource.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {resource.companies.map((company, i) => (
                          <Badge
                            key={i}
                            variant="outline"
                            className="border-[#F4A261] text-[#F4A261] text-xs"
                          >
                            {company}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Collaboration Opportunities */}
      <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
        <CardHeader>
          <CardTitle>Active Collaboration Opportunities</CardTitle>
          <CardDescription>Current cross-portfolio initiatives</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                title: 'Shared Data Infrastructure',
                companies: ['Slate', 'Indexed'],
                description: 'Collaborative development of unified data platform',
                progress: 75,
              },
              {
                title: 'Talent Exchange Program',
                companies: ['All'],
                description: 'Facilitating talent mobility across portfolio',
                progress: 60,
              },
              {
                title: 'Unified Marketing Campaign',
                companies: ['Hooti', 'Resconate'],
                description: 'Joint marketing initiative for healthcare tech',
                progress: 40,
              },
            ].map((opportunity, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-[#1A1F2E] mb-1">{opportunity.title}</h4>
                    <p className="text-sm text-[#64748B]">{opportunity.description}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-[#64748B] mb-1">
                    <span>Progress</span>
                    <span>{opportunity.progress}%</span>
                  </div>
                  <div className="w-full bg-[rgba(8,131,149,0.1)] rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[#088395] to-[#05BFDB] h-2 rounded-full transition-all"
                      style={{ width: `${opportunity.progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {opportunity.companies.map((company, i) => (
                    <Badge
                      key={i}
                      variant="outline"
                      className="border-[#088395] text-[#088395] text-xs"
                    >
                      {company}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

