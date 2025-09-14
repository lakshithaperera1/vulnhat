import type { Metadata } from 'next'
import { CTFEventList } from '@/components/ctf/CTFEventList'
import { CTFHero } from '@/components/ctf/CTFHero'
import { CTFStats } from '@/components/ctf/CTFStats'

export const metadata: Metadata = {
  title: 'CTF Events | VulnHat',
  description: 'Join exciting Capture The Flag competitions and test your cybersecurity skills against fellow enthusiasts.',
}

export default function CTFPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <CTFHero />
      <CTFStats />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CTFEventList />
      </div>
    </div>
  )
}