import { NextResponse } from 'next/server'

export async function GET() {
  // Performance metrics endpoint
  const metrics = {
    timestamp: new Date().toISOString(),
    performance: {
      responseTime: Math.random() * 100 + 50, // Mock - in production, use actual metrics
      requestsPerMinute: Math.floor(Math.random() * 1000 + 500),
      errorRate: Math.random() * 0.05,
      successRate: 1 - Math.random() * 0.05,
    },
    system: {
      memory: {
        used: process.memoryUsage().heapUsed,
        total: process.memoryUsage().heapTotal,
        percentage: (process.memoryUsage().heapUsed / process.memoryUsage().heapTotal) * 100,
      },
      cpu: {
        usage: Math.random() * 30 + 10, // Mock CPU usage
      },
    },
    api: {
      totalRequests: Math.floor(Math.random() * 10000 + 5000),
      activeConnections: Math.floor(Math.random() * 100 + 50),
      averageResponseTime: Math.random() * 200 + 100,
    },
  }

  return NextResponse.json(metrics, {
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    },
  })
}

