'use client'

import { useEffect } from 'react'
import { AlertTriangle } from 'lucide-react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log error to error reporting service
    console.error('Global error:', error)
  }, [error])

  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] p-4">
          <div className="max-w-md w-full bg-white/90 backdrop-blur-sm border border-[rgba(8,131,149,0.12)] rounded-xl p-8 text-center">
            <AlertTriangle className="w-12 h-12 text-[#E76F51] mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-[#1A1F2E] mb-2">Application Error</h1>
            <p className="text-[#64748B] mb-6">
              A critical error occurred. Please refresh the page or contact support.
            </p>
            <button
              onClick={reset}
              className="px-6 py-3 bg-gradient-primary text-white rounded-xl font-semibold hover:shadow-warm-lg transition-all"
            >
              Try Again
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}

