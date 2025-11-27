'use client'

import { useState } from 'react'
import { CheckCircle2, Circle, Clock, FileText, Send, TrendingUp, Building2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

const acquisitionStages = [
  { id: 'submitted', name: 'Submitted', icon: Send, color: '#64748B' },
  { id: 'review', name: 'Under Review', icon: Clock, color: '#F4A261' },
  { id: 'evaluation', name: 'Evaluation', icon: FileText, color: '#088395' },
  { id: 'due-diligence', name: 'Due Diligence', icon: CheckCircle2, color: '#05BFDB' },
  { id: 'approved', name: 'Approved', icon: TrendingUp, color: '#7CB342' },
]

const sampleAcquisitions = [
  {
    id: '1',
    companyName: 'TechStart Inc.',
    industry: 'Technology',
    stage: 'evaluation',
    submittedDate: '2024-12-01',
    description: 'AI-powered SaaS platform for enterprise automation',
    criteria: {
      revenue: '$5M',
      employees: 45,
      growth: '150%',
      fit: 'High',
    },
  },
  {
    id: '2',
    companyName: 'HealthData Solutions',
    industry: 'Healthcare',
    stage: 'due-diligence',
    submittedDate: '2024-11-15',
    description: 'Healthcare data analytics and patient engagement platform',
    criteria: {
      revenue: '$8M',
      employees: 60,
      growth: '120%',
      fit: 'High',
    },
  },
  {
    id: '3',
    companyName: 'FinTech Innovations',
    industry: 'Finance',
    stage: 'review',
    submittedDate: '2024-12-10',
    description: 'Blockchain-based financial services platform',
    criteria: {
      revenue: '$3M',
      employees: 30,
      growth: '200%',
      fit: 'Medium',
    },
  },
]

export function AcquisitionPipeline() {
  const [selectedStage, setSelectedStage] = useState<string | null>(null)

  const filteredAcquisitions = selectedStage
    ? sampleAcquisitions.filter((a) => a.stage === selectedStage)
    : sampleAcquisitions

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent">
            Acquisition Pipeline
          </h1>
          <p className="text-lg text-[#64748B]">
            Manage and track potential acquisitions through our evaluation process
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary text-white hover:shadow-warm-lg">
              <Send className="w-4 h-4 mr-2" />
              Submit Application
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-white/95 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <DialogHeader>
              <DialogTitle>Submit Acquisition Application</DialogTitle>
              <DialogDescription>
                Complete the form below to submit your company for evaluation
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="company-name">Company Name</Label>
                <Input id="company-name" placeholder="Enter company name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input id="industry" placeholder="Technology, Healthcare, Finance, etc." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Company Description</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of your company and value proposition"
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="revenue">Annual Revenue</Label>
                  <Input id="revenue" placeholder="$0M" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employees">Employees</Label>
                  <Input id="employees" placeholder="0" type="number" />
                </div>
              </div>
              <Button className="w-full bg-gradient-primary text-white">
                Submit Application
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Pipeline Stages */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={selectedStage === null ? 'default' : 'outline'}
          onClick={() => setSelectedStage(null)}
          className={selectedStage === null ? 'bg-gradient-primary text-white' : 'border-[rgba(8,131,149,0.2)] text-[#088395]'}
        >
          All Stages
        </Button>
        {acquisitionStages.map((stage) => {
          const Icon = stage.icon
          return (
            <Button
              key={stage.id}
              variant={selectedStage === stage.id ? 'default' : 'outline'}
              onClick={() => setSelectedStage(stage.id)}
              className={selectedStage === stage.id ? 'bg-gradient-primary text-white' : 'border-[rgba(8,131,149,0.2)] text-[#088395]'}
            >
              <Icon className="w-4 h-4 mr-2" />
              {stage.name}
            </Button>
          )
        })}
      </div>

      {/* Acquisition Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAcquisitions.map((acquisition) => {
          const stageInfo = acquisitionStages.find((s) => s.id === acquisition.stage)
          const StageIcon = stageInfo?.icon || Circle

          return (
            <Card
              key={acquisition.id}
              className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-1">{acquisition.companyName}</CardTitle>
                    <Badge className="bg-gradient-to-r from-[rgba(8,131,149,0.1)] to-[rgba(244,162,97,0.1)] border border-[rgba(8,131,149,0.2)] text-[#088395]">
                      {acquisition.industry}
                    </Badge>
                  </div>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${stageInfo?.color}20` }}
                  >
                    <StageIcon className="w-5 h-5" style={{ color: stageInfo?.color }} />
                  </div>
                </div>
                <CardDescription>{acquisition.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-[#64748B]">Revenue</p>
                      <p className="font-semibold text-[#1A1F2E]">{acquisition.criteria.revenue}</p>
                    </div>
                    <div>
                      <p className="text-[#64748B]">Employees</p>
                      <p className="font-semibold text-[#1A1F2E]">{acquisition.criteria.employees}</p>
                    </div>
                    <div>
                      <p className="text-[#64748B]">Growth</p>
                      <p className="font-semibold text-[#1A1F2E]">{acquisition.criteria.growth}</p>
                    </div>
                    <div>
                      <p className="text-[#64748B]">Strategic Fit</p>
                      <Badge
                        variant="outline"
                        className={
                          acquisition.criteria.fit === 'High'
                            ? 'border-[#088395] text-[#088395]'
                            : 'border-[#F4A261] text-[#F4A261]'
                        }
                      >
                        {acquisition.criteria.fit}
                      </Badge>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-[rgba(8,131,149,0.1)]">
                    <p className="text-xs text-[#64748B]">Submitted: {acquisition.submittedDate}</p>
                    <div className="flex gap-2 mt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Evaluation Criteria */}
      <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
        <CardHeader>
          <CardTitle>Acquisition Criteria</CardTitle>
          <CardDescription>Key factors we evaluate in potential acquisitions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Strategic Fit',
                description: 'Alignment with portfolio strategy and synergies',
                weight: 'High',
              },
              {
                title: 'Financial Performance',
                description: 'Revenue growth, profitability, and market position',
                weight: 'High',
              },
              {
                title: 'Team & Culture',
                description: 'Leadership quality and cultural compatibility',
                weight: 'Medium',
              },
              {
                title: 'Technology & Innovation',
                description: 'Technical capabilities and competitive advantage',
                weight: 'High',
              },
            ].map((criteria, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-[#1A1F2E]">{criteria.title}</h4>
                  <Badge className="bg-[rgba(8,131,149,0.1)] text-[#088395] border-[rgba(8,131,149,0.2)]">
                    {criteria.weight}
                  </Badge>
                </div>
                <p className="text-sm text-[#64748B]">{criteria.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

