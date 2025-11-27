'use client'

import { useState } from 'react'
import { CheckCircle2, Circle, Clock, AlertCircle, Database, Shield, Link2, FileText, Eye } from 'lucide-react'
import { defaultOnboardingSteps, complianceChecklist, getOnboardingProgress, getNextStep } from '@/lib/onboarding-data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { OnboardingStep, ComplianceItem } from '@/lib/onboarding-data'

export function OnboardingWorkflow() {
  const [steps, setSteps] = useState(defaultOnboardingSteps)
  const [compliance, setCompliance] = useState(complianceChecklist)

  const progress = getOnboardingProgress(steps)
  const nextStep = getNextStep(steps)

  const getStepIcon = (step: OnboardingStep) => {
    switch (step.status) {
      case 'completed':
        return CheckCircle2
      case 'in-progress':
        return Clock
      case 'blocked':
        return AlertCircle
      default:
        return Circle
    }
  }

  const getStepColor = (step: OnboardingStep) => {
    switch (step.status) {
      case 'completed':
        return '#088395'
      case 'in-progress':
        return '#F4A261'
      case 'blocked':
        return '#E76F51'
      default:
        return '#64748B'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'data':
        return Database
      case 'compliance':
        return Shield
      case 'integration':
        return Link2
      case 'profile':
        return FileText
      case 'review':
        return Eye
      default:
        return Circle
    }
  }

  const handleStepStatusChange = (stepId: string, newStatus: OnboardingStep['status']) => {
    setSteps((prev) =>
      prev.map((step) => (step.id === stepId ? { ...step, status: newStatus } : step))
    )
  }

  const handleComplianceStatusChange = (itemId: string, newStatus: ComplianceItem['status']) => {
    setCompliance((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, status: newStatus } : item))
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent">
          Portfolio Company Onboarding
        </h1>
        <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
          Automated workflow for onboarding new companies into the IncubateHQ portfolio
        </p>
      </div>

      {/* Progress Overview */}
      <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Onboarding Progress</CardTitle>
              <CardDescription>Track your progress through the onboarding workflow</CardDescription>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
                {progress}%
              </div>
              <p className="text-sm text-[#64748B]">Complete</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="h-3 mb-4" />
          {nextStep && (
            <div className="p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]">
              <p className="text-sm text-[#64748B] mb-1">Next Step:</p>
              <p className="font-semibold text-[#1A1F2E]">{nextStep.title}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="workflow" className="w-full">
        <TabsList className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <TabsTrigger value="workflow">Onboarding Workflow</TabsTrigger>
          <TabsTrigger value="compliance">Compliance Checklist</TabsTrigger>
        </TabsList>

        <TabsContent value="workflow" className="space-y-6 mt-6">
          <div className="space-y-4">
            {steps.map((step, index) => {
              const Icon = getStepIcon(step)
              const CategoryIcon = getCategoryIcon(step.category)
              const color = getStepColor(step)

              return (
                <Card
                  key={step.id}
                  className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center border-2"
                          style={{ borderColor: color, backgroundColor: `${color}20` }}
                        >
                          <Icon className="w-6 h-6" style={{ color }} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <CardTitle className="text-xl">{step.title}</CardTitle>
                            {step.required && (
                              <Badge className="bg-[rgba(231,111,81,0.1)] text-[#E76F51] border-[rgba(231,111,81,0.2)] text-xs">
                                Required
                              </Badge>
                            )}
                            <Badge
                              variant="outline"
                              className="text-xs"
                              style={{ borderColor: color, color }}
                            >
                              {step.category}
                            </Badge>
                          </div>
                          <CardDescription>{step.description}</CardDescription>
                          <div className="flex items-center gap-4 mt-3 text-sm text-[#64748B]">
                            <div className="flex items-center gap-1">
                              <CategoryIcon className="w-4 h-4" />
                              <span>{step.category}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{step.estimatedTime}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <select
                          value={step.status}
                          onChange={(e) =>
                            handleStepStatusChange(step.id, e.target.value as OnboardingStep['status'])
                          }
                          className="px-3 py-1 rounded border border-[rgba(8,131,149,0.2)] text-sm text-[#088395] bg-white"
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="completed">Completed</option>
                          <option value="blocked">Blocked</option>
                        </select>
                      </div>
                    </div>
                  </CardHeader>
                  {step.checklist && step.checklist.length > 0 && (
                    <CardContent>
                      <div className="pl-16">
                        <p className="text-sm font-semibold text-[#1A1F2E] mb-2">Checklist:</p>
                        <ul className="space-y-1">
                          {step.checklist.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-[#64748B]">
                              <Circle className="w-4 h-4" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  )}
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {compliance.map((item) => {
              const getCategoryColor = (category: string) => {
                const colors: Record<string, string> = {
                  legal: '#088395',
                  financial: '#F4A261',
                  operational: '#05BFDB',
                  technical: '#E76F51',
                }
                return colors[category] || '#64748B'
              }

              const color = getCategoryColor(item.category)

              return (
                <Card
                  key={item.id}
                  className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] hover:shadow-warm-lg transition-all"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                          {item.required && (
                            <Badge className="bg-[rgba(231,111,81,0.1)] text-[#E76F51] border-[rgba(231,111,81,0.2)] text-xs">
                              Required
                            </Badge>
                          )}
                        </div>
                        <CardDescription>{item.description}</CardDescription>
                        <Badge
                          variant="outline"
                          className="mt-2 text-xs"
                          style={{ borderColor: color, color }}
                        >
                          {item.category}
                        </Badge>
                      </div>
                      <select
                        value={item.status}
                        onChange={(e) =>
                          handleComplianceStatusChange(item.id, e.target.value as ComplianceItem['status'])
                        }
                        className="px-3 py-1 rounded border border-[rgba(8,131,149,0.2)] text-sm text-[#088395] bg-white"
                      >
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                        <option value="verified">Verified</option>
                      </select>
                    </div>
                  </CardHeader>
                  {item.documents && item.documents.length > 0 && (
                    <CardContent>
                      <p className="text-sm font-semibold text-[#1A1F2E] mb-2">Required Documents:</p>
                      <ul className="space-y-1">
                        {item.documents.map((doc, idx) => (
                          <li key={idx} className="text-sm text-[#64748B] flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  )}
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

