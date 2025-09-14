import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VulnHat - Sri Lankan Cybersecurity Community',
  description: 'Join Sri Lanka\'s premier cybersecurity community. Learn, compete in CTF events, attend workshops, and build your career in information security.',
  keywords: ['cybersecurity', 'sri lanka', 'ctf', 'hacking', 'infosec', 'security', 'workshops'],
  authors: [{ name: 'VulnHat Team' }],
  creator: 'VulnHat',
  publisher: 'VulnHat',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://vulnhat.lk',
    title: 'VulnHat - Sri Lankan Cybersecurity Community',
    description: 'Join Sri Lanka\'s premier cybersecurity community. Learn, compete in CTF events, attend workshops, and build your career in information security.',
    siteName: 'VulnHat',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VulnHat - Sri Lankan Cybersecurity Community',
    description: 'Join Sri Lanka\'s premier cybersecurity community. Learn, compete in CTF events, attend workshops, and build your career in information security.',
    creator: '@vulnhat',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-gray-900 text-gray-900 dark:text-white`}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}