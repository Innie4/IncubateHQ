import { handlers } from '@/lib/auth'
import { NextResponse } from 'next/server'

// Wrap handlers with error handling
async function handleRequest(
  handler: (req: Request) => Promise<Response>,
  req: Request
) {
  try {
    return await handler(req)
  } catch (error) {
    console.error('Auth handler error:', error)
    // Return a safe response instead of throwing
    if (req.url.includes('/session')) {
      // For session endpoint, return null session
      return NextResponse.json({ user: null, expires: null }, { status: 200 })
    }
    // For other endpoints, return error response
    return NextResponse.json(
      { error: 'Authentication error', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

export async function GET(req: Request) {
  return handleRequest(handlers.GET, req)
}

export async function POST(req: Request) {
  return handleRequest(handlers.POST, req)
}

