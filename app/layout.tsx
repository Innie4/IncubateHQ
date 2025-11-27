import type { Metadata } from 'next'
import { Outfit, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ReactQueryProvider } from '@/lib/react-query'
import { AuthProvider } from '@/components/auth-provider'
import { ServiceWorkerRegister } from '@/components/service-worker-register'
import './globals.css'

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: '--font-outfit',
  display: 'swap',
});
const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'IncubateHQ | Multi-Industry Parent Enterprise',
  description: 'IncubateHQ - A Delaware-incorporated parent enterprise managing a diverse portfolio of innovative companies across multiple industries.',
  keywords: 'venture capital, portfolio management, enterprise, innovation, technology',
  openGraph: {
    title: 'IncubateHQ | Multi-Industry Parent Enterprise',
    description: 'Nurturing innovation across industries',
    images: [{ url: '/incubate-logo.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IncubateHQ | Multi-Industry Parent Enterprise',
    description: 'Nurturing innovation across industries',
    images: ['/incubate-logo.png'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${dmSans.variable} ${outfit.variable} font-sans antialiased bg-background text-foreground`} suppressHydrationWarning>
        <AuthProvider>
          <ReactQueryProvider>
            {children}
          </ReactQueryProvider>
        </AuthProvider>
        <ServiceWorkerRegister />
        <Analytics />
      </body>
    </html>
  )
}
