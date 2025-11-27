import NextAuth from 'next-auth'
import type { NextAuthConfig } from 'next-auth'

// Generate a fallback secret if AUTH_SECRET is not set (for development/demo)
// In production, always set AUTH_SECRET environment variable
const getAuthSecret = () => {
  if (process.env.AUTH_SECRET) {
    return process.env.AUTH_SECRET
  }
  // Fallback secret for development (not secure for production)
  console.warn('AUTH_SECRET not set, using fallback. Set AUTH_SECRET in production!')
  return process.env.NODE_ENV === 'production' 
    ? 'change-this-secret-in-production' 
    : 'dev-secret-key-change-in-production'
}

// For demo purposes, using credentials provider
// In production, integrate with your user database
const authConfig: NextAuthConfig = {
  secret: getAuthSecret(),
  providers: [
    {
      id: 'credentials',
      name: 'Credentials',
      type: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        // In production, verify against your database
        // For demo: accept demo@incubatehq.com / demo123
        if (
          credentials?.email === 'demo@incubatehq.com' &&
          credentials?.password === 'demo123'
        ) {
          return {
            id: '1',
            email: 'demo@incubatehq.com',
            name: 'Demo Investor',
            role: 'investor',
          }
        }
        
        // Admin user
        if (
          credentials?.email === 'admin@incubatehq.com' &&
          credentials?.password === 'admin123'
        ) {
          return {
            id: '2',
            email: 'admin@incubatehq.com',
            name: 'Admin User',
            role: 'admin',
          }
        }

        return null
      },
    },
  ],
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },
  callbacks: {
    async jwt({ token, user }) {
      try {
        if (user) {
          token.role = user.role
          token.id = user.id
        }
        return token
      } catch (error) {
        console.error('JWT callback error:', error)
        return token
      }
    },
    async session({ session, token }) {
      try {
        if (session.user && token) {
          session.user.role = token.role as string
          session.user.id = token.id as string
        }
        return session
      } catch (error) {
        console.error('Session callback error:', error)
        return session
      }
    },
  },
  session: {
    strategy: 'jwt',
  },
}

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig)

