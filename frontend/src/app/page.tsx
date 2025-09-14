import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedSection } from '@/components/home/FeaturedSection'
import { TestimonialSection } from '@/components/home/StatsSection'
import { NewsletterSection } from '@/components/home/NewsletterSection'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturedSection />
      <TestimonialSection />
      <NewsletterSection />
    </div>
  )
}

export const metadata = {
  title: 'VulnHat - Cybersecurity Community Sri Lanka',
  description: 'Join Sri Lanka\'s premier cybersecurity community. Learn, compete, and grow with VulnHat through CTFs, workshops, and educational content.',
  keywords: ['cybersecurity', 'CTF', 'hacking', 'workshops', 'Sri Lanka', 'security', 'community'],
}

