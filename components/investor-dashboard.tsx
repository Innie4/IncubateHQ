'use client'

import { usePortfolioMetrics } from '@/hooks/use-portfolio'
import { useAuth } from '@/lib/auth-client'
import { signOut } from 'next-auth/react'
import { TrendingUp, DollarSign, Users, Building2, FileText, Calendar, LogOut, Download } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

export function InvestorDashboard() {
  const { user } = useAuth()
  const { data: metrics, isLoading } = usePortfolioMetrics()

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/' })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
            Investor Dashboard
          </h1>
          <p className="text-[#64748B]">
            Welcome back, {user?.name || 'Investor'}
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleSignOut}
          className="border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>

      {/* Key Metrics */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
              <CardHeader>
                <Skeleton className="h-4 w-24" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-32" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : metrics ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-[#64748B]">Total Portfolio Value</CardTitle>
              <DollarSign className="h-5 w-5 text-[#088395]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
                ${metrics.aggregate.totalValuation.toFixed(0)}M
              </div>
              <p className="text-xs text-[#64748B] mt-1">Combined valuation</p>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-[#64748B]">Total Revenue</CardTitle>
              <TrendingUp className="h-5 w-5 text-[#F4A261]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold bg-gradient-to-r from-[#F4A261] to-[#E76F51] bg-clip-text text-transparent">
                ${metrics.aggregate.totalRevenue.toFixed(1)}M
              </div>
              <p className="text-xs text-[#64748B] mt-1">Annual revenue</p>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-[#64748B]">Average Growth</CardTitle>
              <TrendingUp className="h-5 w-5 text-[#088395]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
                {metrics.aggregate.avgGrowthRate.toFixed(0)}%
              </div>
              <p className="text-xs text-[#64748B] mt-1">YoY growth rate</p>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-[#64748B]">Portfolio Companies</CardTitle>
              <Building2 className="h-5 w-5 text-[#088395]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
                4
              </div>
              <p className="text-xs text-[#64748B] mt-1">Active investments</p>
            </CardContent>
          </Card>
        </div>
      ) : null}

      {/* Dashboard Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="reports">Financial Reports</TabsTrigger>
          <TabsTrigger value="updates">Investment Updates</TabsTrigger>
          <TabsTrigger value="documents">Due Diligence</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader>
              <CardTitle>Portfolio Performance</CardTitle>
              <CardDescription>Real-time performance metrics across all investments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]">
                  <div>
                    <p className="font-semibold text-[#1A1F2E]">Total Capital Deployed</p>
                    <p className="text-sm text-[#64748B]">Across all portfolio companies</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#088395]">
                      ${metrics?.aggregate.totalFunding.toFixed(0) || '0'}M
                    </p>
                  </div>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]">
                  <div>
                    <p className="font-semibold text-[#1A1F2E]">Total Employees</p>
                    <p className="text-sm text-[#64748B]">Combined workforce</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#088395]">
                      {metrics?.aggregate.totalEmployees || 0}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6 mt-6">
          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader>
              <CardTitle>Financial Reports</CardTitle>
              <CardDescription>Quarterly and annual financial reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'Q4 2024 Portfolio Report', date: '2024-12-15', type: 'Quarterly' },
                  { name: 'Annual Report 2024', date: '2024-12-31', type: 'Annual' },
                  { name: 'Q3 2024 Portfolio Report', date: '2024-09-30', type: 'Quarterly' },
                ].map((report, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)] hover:border-[#088395] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <FileText className="w-8 h-8 text-[#088395]" />
                      <div>
                        <p className="font-semibold text-[#1A1F2E]">{report.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Calendar className="w-4 h-4 text-[#64748B]" />
                          <span className="text-sm text-[#64748B]">{report.date}</span>
                          <Badge variant="outline" className="ml-2 border-[#088395] text-[#088395]">
                            {report.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="updates" className="space-y-6 mt-6">
          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader>
              <CardTitle>Investment Updates</CardTitle>
              <CardDescription>Latest updates from portfolio companies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    company: 'Slate',
                    title: 'Series B Funding Round Completed',
                    date: '2024-12-20',
                    summary: 'Successfully closed $50M Series B funding round led by top-tier VCs.',
                  },
                  {
                    company: 'Indexed',
                    title: 'Record Revenue Quarter',
                    date: '2024-12-15',
                    summary: 'Q4 revenue exceeded projections by 25%, marking strongest quarter to date.',
                  },
                  {
                    company: 'Hooti',
                    title: 'User Milestone Achieved',
                    date: '2024-12-10',
                    summary: 'Reached 3M active users, representing 200% YoY growth.',
                  },
                ].map((update, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className="bg-gradient-to-r from-[rgba(8,131,149,0.1)] to-[rgba(244,162,97,0.1)] border border-[rgba(8,131,149,0.2)] text-[#088395]">
                            {update.company}
                          </Badge>
                          <span className="text-xs text-[#64748B]">{update.date}</span>
                        </div>
                        <h4 className="font-semibold text-[#1A1F2E] mt-2">{update.title}</h4>
                      </div>
                    </div>
                    <p className="text-sm text-[#64748B] mt-2">{update.summary}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6 mt-6">
          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader>
              <CardTitle>Due Diligence Materials</CardTitle>
              <CardDescription>Access to comprehensive due diligence documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'Portfolio Company Overview', category: 'Overview', date: '2024-12-01' },
                  { name: 'Financial Statements - Q4 2024', category: 'Financials', date: '2024-12-15' },
                  { name: 'Market Analysis Report', category: 'Analysis', date: '2024-11-30' },
                  { name: 'Legal & Compliance Documentation', category: 'Legal', date: '2024-11-15' },
                ].map((doc, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)] hover:border-[#088395] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <FileText className="w-6 h-6 text-[#088395]" />
                      <div>
                        <p className="font-semibold text-[#1A1F2E]">{doc.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs border-[#64748B] text-[#64748B]">
                            {doc.category}
                          </Badge>
                          <span className="text-xs text-[#64748B]">{doc.date}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

