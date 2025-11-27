'use client'

import { useEffect, useState } from 'react'
import { Activity, Server, Zap, AlertTriangle, CheckCircle2, Clock } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useQuery } from '@tanstack/react-query'

interface HealthStatus {
  status: string
  timestamp: string
  uptime: number
  services: {
    database: string
    api: string
    cache: string
  }
}

interface Metrics {
  performance: {
    responseTime: number
    requestsPerMinute: number
    errorRate: number
    successRate: number
  }
  system: {
    memory: {
      used: number
      total: number
      percentage: number
    }
    cpu: {
      usage: number
    }
  }
  api: {
    totalRequests: number
    activeConnections: number
    averageResponseTime: number
  }
}

async function fetchHealth(): Promise<HealthStatus> {
  const response = await fetch('/api/monitoring/health')
  if (!response.ok) throw new Error('Failed to fetch health')
  return response.json()
}

async function fetchMetrics(): Promise<Metrics> {
  const response = await fetch('/api/monitoring/metrics')
  if (!response.ok) throw new Error('Failed to fetch metrics')
  return response.json()
}

export function MonitoringDashboard() {
  const { data: health, isLoading: healthLoading } = useQuery({
    queryKey: ['health'],
    queryFn: fetchHealth,
    refetchInterval: 30000, // Refresh every 30 seconds
  })

  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['metrics'],
    queryFn: fetchMetrics,
    refetchInterval: 10000, // Refresh every 10 seconds
  })

  const getServiceStatus = (status: string) => {
    return status === 'connected' || status === 'operational' ? (
      <CheckCircle2 className="w-4 h-4 text-[#088395]" />
    ) : (
      <AlertTriangle className="w-4 h-4 text-[#E76F51]" />
    )
  }

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400)
    const hours = Math.floor((seconds % 86400) / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${days}d ${hours}h ${minutes}m`
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-[#1A1F2E] via-[#088395] to-[#1A1F2E] bg-clip-text text-transparent">
          System Monitoring & Health
        </h1>
        <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
          Real-time monitoring of system health, performance, and service status
        </p>
      </div>

      {/* Health Status */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">System Status</CardTitle>
            {health ? (
              health.status === 'healthy' ? (
                <CheckCircle2 className="h-5 w-5 text-[#088395]" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-[#E76F51]" />
              )
            ) : (
              <Clock className="h-5 w-5 text-[#64748B]" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              {healthLoading ? 'Loading...' : health?.status.toUpperCase() || 'UNKNOWN'}
            </div>
            <p className="text-xs text-[#64748B] mt-1">Overall system health</p>
          </CardContent>
        </Card>

        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Uptime</CardTitle>
            <Clock className="h-5 w-5 text-[#088395]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              {healthLoading ? '...' : health ? formatUptime(health.uptime) : '0d 0h 0m'}
            </div>
            <p className="text-xs text-[#64748B] mt-1">System uptime</p>
          </CardContent>
        </Card>

        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Response Time</CardTitle>
            <Zap className="h-5 w-5 text-[#F4A261]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#F4A261] to-[#E76F51] bg-clip-text text-transparent">
              {metricsLoading ? '...' : metrics ? `${metrics.performance.responseTime.toFixed(0)}ms` : '0ms'}
            </div>
            <p className="text-xs text-[#64748B] mt-1">Average response time</p>
          </CardContent>
        </Card>

        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-[#64748B]">Requests/min</CardTitle>
            <Activity className="h-5 w-5 text-[#088395]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              {metricsLoading ? '...' : metrics ? metrics.performance.requestsPerMinute.toLocaleString() : '0'}
            </div>
            <p className="text-xs text-[#64748B] mt-1">Requests per minute</p>
          </CardContent>
        </Card>
      </div>

      {/* Service Status */}
      {health && (
        <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
          <CardHeader>
            <CardTitle>Service Status</CardTitle>
            <CardDescription>Status of critical services and dependencies</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(health.services).map(([service, status]) => (
                <div
                  key={service}
                  className="flex items-center justify-between p-4 bg-gradient-to-br from-[rgba(8,131,149,0.05)] to-[rgba(244,162,97,0.05)] rounded-lg border border-[rgba(8,131,149,0.1)]"
                >
                  <div className="flex items-center gap-3">
                    <Server className="w-5 h-5 text-[#088395]" />
                    <div>
                      <p className="font-semibold text-[#1A1F2E] capitalize">{service}</p>
                      <p className="text-xs text-[#64748B]">{status}</p>
                    </div>
                  </div>
                  {getServiceStatus(status)}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Performance Metrics */}
      {metrics && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader>
              <CardTitle>System Resources</CardTitle>
              <CardDescription>CPU and memory usage</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#64748B]">Memory Usage</span>
                  <span className="font-semibold text-[#1A1F2E]">
                    {metrics.system.memory.percentage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-[rgba(8,131,149,0.1)] rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-[#088395] to-[#05BFDB] h-2 rounded-full transition-all"
                    style={{ width: `${metrics.system.memory.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-[#64748B] mt-1">
                  {(metrics.system.memory.used / 1024 / 1024).toFixed(0)} MB /{' '}
                  {(metrics.system.memory.total / 1024 / 1024).toFixed(0)} MB
                </p>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#64748B]">CPU Usage</span>
                  <span className="font-semibold text-[#1A1F2E]">
                    {metrics.system.cpu.usage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-[rgba(8,131,149,0.1)] rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-[#F4A261] to-[#E76F51] h-2 rounded-full transition-all"
                    style={{ width: `${metrics.system.cpu.usage}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
            <CardHeader>
              <CardTitle>API Performance</CardTitle>
              <CardDescription>API metrics and statistics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Total Requests</p>
                  <p className="text-2xl font-bold text-[#088395]">
                    {metrics.api.totalRequests.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Active Connections</p>
                  <p className="text-2xl font-bold text-[#088395]">
                    {metrics.api.activeConnections}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Avg Response</p>
                  <p className="text-2xl font-bold text-[#F4A261]">
                    {metrics.api.averageResponseTime.toFixed(0)}ms
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Success Rate</p>
                  <p className="text-2xl font-bold text-[#088395]">
                    {(metrics.performance.successRate * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

