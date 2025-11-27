import { NextResponse } from 'next/server'

export async function GET() {
  // Health check endpoint for monitoring
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.npm_package_version || '1.0.0',
    services: {
      database: 'connected', // Mock - in production, check actual DB connection
      api: 'operational',
      cache: 'operational',
    },
  }

  return NextResponse.json(health, {
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    },
  })
}

