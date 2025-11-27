'use client'

import { useState } from 'react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, Users, MousePointerClick, Clock, Eye, Target } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'

const COLORS = ['#088395', '#05BFDB', '#F4A261', '#E76F51', '#7CB342']

// Mock analytics data
const pageViewsData = [
  { date: '2024-12-01', views: 1250, visitors: 890, sessions: 1100 },
  { date: '2024-12-02', views: 1420, visitors: 1020, sessions: 1280 },
  { date: '2024-12-03', views: 1380, visitors: 980, sessions: 1200 },
  { date: '2024-12-04', views: 1650, visitors: 1150, sessions: 1450 },
  { date: '2024-12-05', views: 1520, visitors: 1080, sessions: 1350 },
  { date: '2024-12-06', views: 1780, visitors: 1250, sessions: 1600 },
  { date: '2024-12-07', views: 1900, visitors: 1350, sessions: 1720 },
]

const trafficSourcesData = [
  { name: 'Direct', value: 45, color: '#088395' },
  { name: 'Organic Search', value: 30, color: '#05BFDB' },
  { name: 'Social Media', value: 15, color: '#F4A261' },
  { name: 'Referral', value: 10, color: '#E76F51' },
]

const conversionFunnelData = [
  { stage: 'Visitors', count: 10000, percentage: 100 },
  { stage: 'Engaged', count: 6500, percentage: 65 },
  { stage: 'Interested', count: 3200, percentage: 32 },
  { stage: 'Contacted', count: 1200, percentage: 12 },
  { stage: 'Converted', count: 450, percentage: 4.5 },
]

const topPagesData = [
  { page: '/', views: 8500, bounceRate: 35, avgTime: '2:45' },
  { page: '/portfolio', views: 6200, bounceRate: 28, avgTime: '4:20' },
  { page: '/portfolio/slate', views: 3200, bounceRate: 22, avgTime: '5:15' },
  { page: '/investor', views: 1800, bounceRate: 45, avgTime: '8:30' },
  { page: '/synergies', views: 1200, bounceRate: 30, avgTime: '3:45' },
]

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('7d')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent">
            Analytics & Business Intelligence
          </h1>
          <p className="text-lg text-[#64748B]">
            Comprehensive insights into user behavior and business metrics
          </p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[180px] border-[rgba(8,131,149,0.2)]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Total Page Views</CardTitle>
            <Eye className="h-5 w-5 text-[#088395]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              10,950
            </div>
            <p className="text-xs text-[#64748B] mt-1">
              <span className="text-[#088395]">+12.5%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Unique Visitors</CardTitle>
            <Users className="h-5 w-5 text-[#F4A261]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#F4A261] to-[#E76F51] bg-clip-text text-transparent">
              7,720
            </div>
            <p className="text-xs text-[#64748B] mt-1">
              <span className="text-[#088395]">+8.3%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Avg. Session Duration</CardTitle>
            <Clock className="h-5 w-5 text-[#088395]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              4:32
            </div>
            <p className="text-xs text-[#64748B] mt-1">
              <span className="text-[#088395]">+15.2%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Conversion Rate</CardTitle>
            <Target className="h-5 w-5 text-[#088395]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              4.5%
            </div>
            <p className="text-xs text-[#64748B] mt-1">
              <span className="text-[#088395]">+2.1%</span> from last period
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="traffic">Traffic Sources</TabsTrigger>
          <TabsTrigger value="conversion">Conversion Funnel</TabsTrigger>
          <TabsTrigger value="pages">Top Pages</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader>
              <CardTitle>Page Views & Visitors</CardTitle>
              <CardDescription>Traffic trends over the selected period</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={pageViewsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(8,131,149,0.1)" />
                  <XAxis dataKey="date" stroke="#64748B" fontSize={12} />
                  <YAxis stroke="#64748B" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid rgba(8,131,149,0.2)',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="views"
                    stroke="#088395"
                    strokeWidth={2}
                    name="Page Views"
                  />
                  <Line
                    type="monotone"
                    dataKey="visitors"
                    stroke="#F4A261"
                    strokeWidth={2}
                    name="Visitors"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="traffic" className="space-y-6 mt-6">
          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader>
              <CardTitle>Traffic Sources</CardTitle>
              <CardDescription>Distribution of traffic by source</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={trafficSourcesData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {trafficSourcesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid rgba(8,131,149,0.2)',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conversion" className="space-y-6 mt-6">
          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader>
              <CardTitle>Conversion Funnel</CardTitle>
              <CardDescription>User journey from visitor to conversion</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={conversionFunnelData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(8,131,149,0.1)" />
                  <XAxis dataKey="stage" stroke="#64748B" fontSize={12} />
                  <YAxis stroke="#64748B" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid rgba(8,131,149,0.2)',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="count" fill="#088395" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pages" className="space-y-6 mt-6">
          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader>
              <CardTitle>Top Pages</CardTitle>
              <CardDescription>Most visited pages with engagement metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topPagesData.map((page, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-[#1A1F2E]">{page.page}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-[#64748B]">
                        <span>{page.views.toLocaleString()} views</span>
                        <span>Bounce: {page.bounceRate}%</span>
                        <span>Avg: {page.avgTime}</span>
                      </div>
                    </div>
                    <Badge className="bg-[rgba(8,131,149,0.1)] text-[#088395] border-[rgba(8,131,149,0.2)]">
                      #{index + 1}
                    </Badge>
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

