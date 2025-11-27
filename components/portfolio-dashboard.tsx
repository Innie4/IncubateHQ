'use client'

import { useMemo } from 'react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { portfolioCompanies } from '@/lib/portfolio-data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, DollarSign, Users, Building2 } from 'lucide-react'
import { GeographicMap } from '@/components/geographic-map'

const COLORS = ['#088395', '#05BFDB', '#F4A261', '#E76F51']

export function PortfolioDashboard() {
  // Calculate aggregate metrics
  const aggregateMetrics = useMemo(() => {
    const totalRevenue = portfolioCompanies.reduce((sum, company) => sum + company.performance.revenue, 0)
    const totalEmployees = portfolioCompanies.reduce((sum, company) => sum + company.performance.employees, 0)
    const totalValuation = portfolioCompanies.reduce((sum, company) => sum + company.performance.valuation, 0)
    const avgGrowthRate = portfolioCompanies.reduce((sum, company) => sum + company.performance.growthRate, 0) / portfolioCompanies.length
    const totalFunding = portfolioCompanies.reduce((sum, company) => sum + company.performance.fundingRaised, 0)

    return {
      totalRevenue,
      totalEmployees,
      totalValuation,
      avgGrowthRate,
      totalFunding
    }
  }, [])

  // Prepare revenue data for chart
  const revenueData = useMemo(() => {
    return portfolioCompanies.map(company => ({
      name: company.name,
      revenue: company.performance.revenue,
      valuation: company.performance.valuation
    }))
  }, [])

  // Prepare growth data for line chart
  const growthData = useMemo(() => {
    return portfolioCompanies
      .sort((a, b) => new Date(a.investmentDate).getTime() - new Date(b.investmentDate).getTime())
      .map(company => ({
        name: company.name,
        growth: company.performance.growthRate,
        revenue: company.performance.revenue,
        date: new Date(company.investmentDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
      }))
  }, [])

  // Prepare industry distribution data
  const industryData = useMemo(() => {
    const industryMap = new Map<string, number>()
    portfolioCompanies.forEach(company => {
      const count = industryMap.get(company.industry) || 0
      industryMap.set(company.industry, count + 1)
    })
    return Array.from(industryMap.entries()).map(([name, value]) => ({ name, value }))
  }, [])

  // Prepare stage distribution data
  const stageData = useMemo(() => {
    const stageMap = new Map<string, number>()
    portfolioCompanies.forEach(company => {
      const count = stageMap.get(company.stage) || 0
      stageMap.set(company.stage, count + 1)
    })
    return Array.from(stageMap.entries()).map(([name, value]) => ({ name, value }))
  }, [])

  return (
    <div className="space-y-8">
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Total Revenue</CardTitle>
            <DollarSign className="h-5 w-5 text-[#088395]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              ${aggregateMetrics.totalRevenue.toFixed(1)}M
            </div>
            <p className="text-xs text-[#64748B] mt-1">Combined portfolio revenue</p>
          </CardContent>
        </Card>

        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Total Valuation</CardTitle>
            <TrendingUp className="h-5 w-5 text-[#F4A261]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#F4A261] to-[#E76F51] bg-clip-text text-transparent">
              ${aggregateMetrics.totalValuation.toFixed(0)}M
            </div>
            <p className="text-xs text-[#64748B] mt-1">Combined portfolio valuation</p>
          </CardContent>
        </Card>

        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Total Employees</CardTitle>
            <Users className="h-5 w-5 text-[#088395]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              {aggregateMetrics.totalEmployees}
            </div>
            <p className="text-xs text-[#64748B] mt-1">Across all companies</p>
          </CardContent>
        </Card>

        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Avg Growth Rate</CardTitle>
            <Building2 className="h-5 w-5 text-[#088395]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              {aggregateMetrics.avgGrowthRate.toFixed(0)}%
            </div>
            <p className="text-xs text-[#64748B] mt-1">Average YoY growth</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue & Valuation Bar Chart */}
        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader>
            <CardTitle>Revenue & Valuation by Company</CardTitle>
            <CardDescription>Financial performance across portfolio</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(8,131,149,0.1)" />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748B"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#64748B"
                  fontSize={12}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid rgba(8,131,149,0.2)',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Bar dataKey="revenue" fill="#088395" name="Revenue ($M)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="valuation" fill="#F4A261" name="Valuation ($M)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Growth Rate Line Chart */}
        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader>
            <CardTitle>Growth Trajectory</CardTitle>
            <CardDescription>Growth rate by investment timeline</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(8,131,149,0.1)" />
                <XAxis 
                  dataKey="date" 
                  stroke="#64748B"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#64748B"
                  fontSize={12}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid rgba(8,131,149,0.2)',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="growth" 
                  stroke="#088395" 
                  strokeWidth={3}
                  name="Growth Rate (%)"
                  dot={{ fill: '#088395', r: 5 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Industry Distribution Pie Chart */}
        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader>
            <CardTitle>Industry Distribution</CardTitle>
            <CardDescription>Portfolio diversification by vertical</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={industryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {industryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid rgba(8,131,149,0.2)',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Stage Distribution Pie Chart */}
        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader>
            <CardTitle>Stage Distribution</CardTitle>
            <CardDescription>Portfolio companies by funding stage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stageData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {stageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid rgba(8,131,149,0.2)',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Geographic Distribution */}
      <div className="mt-8">
        <GeographicMap />
      </div>
    </div>
  )
}

