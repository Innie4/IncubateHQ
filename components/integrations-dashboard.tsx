'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, Clock, Settings, Link2, TrendingUp, MessageSquare, Mail, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface Integration {
  id: string
  name: string
  category: 'crm' | 'financial' | 'communication' | 'marketing' | 'analytics'
  description: string
  status: 'connected' | 'disconnected' | 'pending' | 'error'
  icon: typeof Settings
  lastSync?: string
  company?: string
}

const integrations: Integration[] = [
  {
    id: 'salesforce',
    name: 'Salesforce',
    category: 'crm',
    description: 'Customer relationship management and lead tracking',
    status: 'connected',
    icon: Settings,
    lastSync: '2024-12-20 10:30 AM',
    company: 'Slate',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'crm',
    description: 'Marketing, sales, and service platform',
    status: 'connected',
    icon: Settings,
    lastSync: '2024-12-20 09:15 AM',
  },
  {
    id: 'quickbooks',
    name: 'QuickBooks',
    category: 'financial',
    description: 'Accounting and financial management',
    status: 'connected',
    icon: TrendingUp,
    lastSync: '2024-12-20 11:00 AM',
    company: 'Indexed',
  },
  {
    id: 'netsuite',
    name: 'NetSuite',
    category: 'financial',
    description: 'Enterprise resource planning and financials',
    status: 'disconnected',
    icon: TrendingUp,
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'communication',
    description: 'Team communication and collaboration',
    status: 'connected',
    icon: MessageSquare,
    lastSync: '2024-12-20 12:00 PM',
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    category: 'communication',
    description: 'Collaboration and communication platform',
    status: 'disconnected',
    icon: MessageSquare,
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    category: 'marketing',
    description: 'Email marketing and automation',
    status: 'connected',
    icon: Mail,
    lastSync: '2024-12-20 08:00 AM',
  },
  {
    id: 'convertkit',
    name: 'ConvertKit',
    category: 'marketing',
    description: 'Email marketing for creators',
    status: 'disconnected',
    icon: Mail,
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    category: 'analytics',
    description: 'Web analytics and reporting',
    status: 'connected',
    icon: BarChart3,
    lastSync: '2024-12-20 01:00 PM',
  },
  {
    id: 'mixpanel',
    name: 'Mixpanel',
    category: 'analytics',
    description: 'Product analytics and user behavior tracking',
    status: 'pending',
    icon: BarChart3,
  },
]

export function IntegrationsDashboard() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredIntegrations = selectedCategory
    ? integrations.filter((int) => int.category === selectedCategory)
    : integrations

  const getStatusIcon = (status: Integration['status']) => {
    switch (status) {
      case 'connected':
        return CheckCircle2
      case 'disconnected':
        return XCircle
      case 'pending':
        return Clock
      case 'error':
        return XCircle
      default:
        return Clock
    }
  }

  const getStatusColor = (status: Integration['status']) => {
    switch (status) {
      case 'connected':
        return '#088395'
      case 'disconnected':
        return '#64748B'
      case 'pending':
        return '#F4A261'
      case 'error':
        return '#E76F51'
      default:
        return '#64748B'
    }
  }

  const getCategoryName = (category: string) => {
    const names: Record<string, string> = {
      crm: 'CRM',
      financial: 'Financial',
      communication: 'Communication',
      marketing: 'Marketing',
      analytics: 'Analytics',
    }
    return names[category] || category
  }

  const connectedCount = integrations.filter((int) => int.status === 'connected').length
  const totalCount = integrations.length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent">
            Third-Party Integrations
          </h1>
          <p className="text-lg text-[#64748B]">
            Manage integrations with external services and platforms
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
            {connectedCount}/{totalCount}
          </div>
          <p className="text-sm text-[#64748B]">Connected</p>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={selectedCategory === null ? 'default' : 'outline'}
          onClick={() => setSelectedCategory(null)}
          className={selectedCategory === null ? 'bg-gradient-primary text-white' : 'border-[rgba(8,131,149,0.2)] text-[#088395]'}
        >
          All
        </Button>
        {['crm', 'financial', 'communication', 'marketing', 'analytics'].map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? 'bg-gradient-primary text-white' : 'border-[rgba(8,131,149,0.2)] text-[#088395]'}
          >
            {getCategoryName(category)}
          </Button>
        ))}
      </div>

      {/* Integrations Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration) => {
          const StatusIcon = getStatusIcon(integration.status)
          const IntegrationIcon = integration.icon
          const statusColor = getStatusColor(integration.status)

          return (
            <Card
              key={integration.id}
              className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${statusColor}20` }}
                    >
                      <IntegrationIcon className="w-5 h-5" style={{ color: statusColor }} />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{integration.name}</CardTitle>
                      <Badge
                        variant="outline"
                        className="mt-1 text-xs"
                        style={{ borderColor: statusColor, color: statusColor }}
                      >
                        {getCategoryName(integration.category)}
                      </Badge>
                    </div>
                  </div>
                  <StatusIcon className="w-5 h-5" style={{ color: statusColor }} />
                </div>
                <CardDescription>{integration.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {integration.company && (
                    <div className="text-sm text-[#64748B]">
                      <span className="font-medium">Company:</span> {integration.company}
                    </div>
                  )}
                  {integration.lastSync && (
                    <div className="text-sm text-[#64748B]">
                      <span className="font-medium">Last Sync:</span> {integration.lastSync}
                    </div>
                  )}
                  <div className="flex gap-2">
                    {integration.status === 'connected' ? (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
                      >
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                    ) : (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="flex-1 bg-gradient-primary text-white hover:shadow-warm-lg">
                            <Link2 className="w-4 h-4 mr-2" />
                            Connect
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white/95 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
                          <DialogHeader>
                            <DialogTitle>Connect {integration.name}</DialogTitle>
                            <DialogDescription>
                              Configure the connection to {integration.name}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 mt-4">
                            <div className="space-y-2">
                              <Label htmlFor="api-key">API Key</Label>
                              <Input id="api-key" placeholder="Enter API key" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="api-secret">API Secret</Label>
                              <Input id="api-secret" type="password" placeholder="Enter API secret" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="company">Company (Optional)</Label>
                              <Input id="company" placeholder="Select company" />
                            </div>
                            <Button className="w-full bg-gradient-primary text-white">
                              Connect Integration
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Integration Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: 'Total Integrations', value: totalCount, color: '#088395' },
          { label: 'Connected', value: connectedCount, color: '#088395' },
          { label: 'Pending', value: integrations.filter((int) => int.status === 'pending').length, color: '#F4A261' },
          { label: 'Disconnected', value: integrations.filter((int) => int.status === 'disconnected').length, color: '#64748B' },
        ].map((stat, index) => (
          <Card key={index} className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardContent className="p-6">
              <div className="text-sm text-[#64748B] mb-1">{stat.label}</div>
              <div className="text-3xl font-bold" style={{ color: stat.color }}>
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

