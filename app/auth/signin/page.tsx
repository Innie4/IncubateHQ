'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Building2, Lock, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { BubbleBackground } from '@/components/animations'

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError('Invalid email or password')
      } else {
        router.push('/investor')
        router.refresh()
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FAFCFF] via-[#F0F7FF] to-[#E8F4FF] relative">
      <BubbleBackground />
      <Header />
      
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[calc(100vh-80px)]">
        <Card className="w-full max-w-md bg-white/90 backdrop-blur-sm border-[rgba(8,131,149,0.12)] shadow-warm-lg">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#088395] to-[#F4A261] rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-3xl bg-gradient-to-r from-[#088395] to-[#05BFDB] bg-clip-text text-transparent">
              Investor Portal
            </CardTitle>
            <CardDescription className="text-base mt-2">
              Sign in to access your portfolio dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-[rgba(231,111,81,0.1)] border border-[rgba(231,111,81,0.2)] rounded-lg text-sm text-[#E76F51]">
                  {error}
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#1A1F2E]">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748B]" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="investor@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 border-[rgba(8,131,149,0.2)] focus:border-[#088395]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-[#1A1F2E]">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748B]" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10 border-[rgba(8,131,149,0.2)] focus:border-[#088395]"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-primary text-white hover:shadow-warm-lg transition-all"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>

              <div className="pt-4 border-t border-[rgba(8,131,149,0.1)]">
                <p className="text-xs text-[#64748B] text-center">
                  Demo credentials: demo@incubatehq.com / demo123
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </main>
  )
}

