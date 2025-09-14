import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact/ContactForm'
import { ContactInfo } from '@/components/contact/ContactInfo'

export const metadata: Metadata = {
  title: 'Contact Us | VulnHat',
  description: 'Get in touch with the VulnHat team. We\'d love to hear from you!',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-950 relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(34,197,94,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(59,130,246,0.12)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_70%,rgba(168,85,247,0.10)_0%,transparent_70%)]" />
      </div>

      {/* Animated Tech Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: `linear-gradient(rgba(34,197,94,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} 
        />
      </div>

      {/* Hero Section */}
      <div className="relative z-10 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center relative">
            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <div
                  key={`contact-particle-${i}`}
                  className="absolute w-2 h-2 bg-green-400/30 rounded-full animate-bounce"
                  style={{
                    left: `${15 + i * 15}%`,
                    top: `${10 + (i % 3) * 30}%`,
                    animationDelay: `${i * 0.6}s`,
                    animationDuration: '4s'
                  }}
                />
              ))}
            </div>

            {/* Main Badge */}
            <div className="inline-flex items-center rounded-full bg-green-500/20 px-8 py-4 text-sm font-semibold text-green-300 backdrop-blur-sm mb-8 border-2 border-green-500/40 shadow-xl shadow-green-500/20 relative">
              <svg className="w-5 h-5 mr-3 animate-pulse text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="font-mono tracking-wider">SECURE COMMUNICATIONS</span>
              <div className="absolute -right-1 -top-1 w-3 h-3 bg-green-400 rounded-full animate-ping" />
            </div>

            {/* Title */}
            <h1 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">
              <span className="block text-white font-mono">CONNECT</span>
              <span className="block bg-gradient-to-r from-green-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent font-mono">
                WITH US
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Have questions about our <span className="text-transparent bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text font-semibold">elite cybersecurity community</span>? 
              We'd love to hear from you and help you on your <span className="text-green-300 font-semibold">security journey</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 relative">
              {/* Holographic border effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-3xl blur-lg opacity-60" />
              <div className="relative bg-gradient-to-br from-blue-500/10 via-black/80 to-cyan-500/10 backdrop-blur-3xl border-2 border-blue-500/30 rounded-3xl overflow-hidden">
                {/* Corner tech brackets */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-blue-400/80" />
                <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-blue-400/80" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-blue-400/80" />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-blue-400/80" />

                {/* Header status bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-80" />

                <div className="relative z-10 p-8">
                  <ContactInfo />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 relative">
              {/* Animated outer glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-green-600/30 via-emerald-600/20 to-green-600/30 rounded-3xl blur-2xl opacity-60 animate-pulse" />
              
              <div className="relative bg-gradient-to-br from-green-500/10 via-black/80 to-emerald-500/10 backdrop-blur-3xl border-2 border-green-500/30 rounded-3xl overflow-hidden">
                {/* Scan lines effect */}
                <div className="absolute inset-0 opacity-5">
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: `repeating-linear-gradient(
                        45deg,
                        transparent,
                        transparent 2px,
                        rgba(34, 197, 94, 0.1) 2px,
                        rgba(34, 197, 94, 0.1) 4px
                      )`
                    }}
                  />
                </div>

                {/* Corner tech brackets */}
                <div className="absolute top-6 left-6 w-8 h-8 border-l-4 border-t-4 border-green-400/80 opacity-60" />
                <div className="absolute top-6 right-6 w-8 h-8 border-r-4 border-t-4 border-green-400/80 opacity-60" />
                <div className="absolute bottom-6 left-6 w-8 h-8 border-l-4 border-b-4 border-green-400/80 opacity-60" />
                <div className="absolute bottom-6 right-6 w-8 h-8 border-r-4 border-b-4 border-green-400/80 opacity-60" />

                {/* Header status bar */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-60" />

                <div className="relative z-10 p-12">
                  <div className="mb-8 text-center">
                    <div className="inline-flex items-center rounded-full bg-green-500/20 px-6 py-3 text-sm font-semibold text-green-300 backdrop-blur-sm mb-4 border border-green-500/40">
                      <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <span className="font-mono tracking-wider">SECURE MESSAGE</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white font-mono tracking-wider">SEND ENCRYPTED MESSAGE</h3>
                  </div>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Community CTA Section */}
      <div className="relative z-10 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-2xl border border-purple-500/40 rounded-3xl p-12 text-center">
            {/* Corner HUD elements */}
            <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-purple-400/60" />
            <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-purple-400/60" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-purple-400/60" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-purple-400/60" />

            {/* Badge */}
            <div className="inline-flex items-center rounded-full bg-purple-500/20 px-6 py-3 text-sm font-semibold text-purple-300 backdrop-blur-sm mb-8 border border-purple-500/40 shadow-lg shadow-purple-500/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="font-mono tracking-wider">JOIN THE COMMUNITY</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 font-mono tracking-wider">
              READY TO START YOUR
              <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                SECURITY JOURNEY?
              </span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-mono">
              Don't wait—join <span className="text-purple-300 font-semibold">VulnHat's elite community</span> today and start building your cybersecurity skills with hands-on challenges, expert mentorship, and real-world experience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="/workshops"
                className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-black font-mono font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40 transform hover:scale-105"
              >
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  EXPLORE WORKSHOPS
                </span>
              </a>
              <a
                href="/about"
                className="group border-2 border-purple-500 text-purple-300 hover:bg-purple-500/10 font-mono font-bold px-8 py-4 rounded-xl hover:border-purple-400 hover:text-purple-200 transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  LEARN MORE ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}