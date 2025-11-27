'use client'

import { useEffect } from 'react'
import { AlertTriangle, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log error to error reporting service
    console.error('Application error:', error)
    
    // In production, send to error tracking service
    if (process.env.NODE_ENV === 'production') {
      // Example: Sentry.captureException(error)
    }
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] p-4">
      <Card className="max-w-md w-full bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)]">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-[#E76F51]" />
            <CardTitle className="text-2xl">Something went wrong</CardTitle>
          </div>
          <CardDescription>
            We encountered an unexpected error. Please try again.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {process.env.NODE_ENV === 'development' && (
            <div className="p-4 bg-[rgba(231,111,81,0.1)] rounded-lg border border-[rgba(231,111,81,0.2)]">
              <p className="text-sm font-mono text-[#64748B] break-all">
                {error.message}
              </p>
              {error.digest && (
                <p className="text-xs text-[#64748B] mt-2">
                  Error ID: {error.digest}
                </p>
              )}
            </div>
          )}
          <div className="flex gap-3">
            <Button
              onClick={reset}
              className="flex-1 bg-gradient-primary text-white hover:shadow-warm-lg"
            >
              Try Again
            </Button>
            <Button
              variant="outline"
              onClick={() => window.location.href = '/'}
              className="flex-1 border-[rgba(8,131,149,0.2)] text-[#088395] hover:bg-[#088395] hover:text-white"
            >
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

