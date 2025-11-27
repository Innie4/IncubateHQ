import NextAuth from 'next-auth'
import type { NextAuthConfig } from 'next-auth'

// For demo purposes, using credentials provider
// In production, integrate with your user database
const authConfig: NextAuthConfig = {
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
      if (user) {
        token.role = user.role
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string
        session.user.id = token.id as string
      }
      return session
    },
  },
  session: {
    strategy: 'jwt',
  },
}

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig)

