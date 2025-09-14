'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { 
  EnvelopeIcon, 
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  BoltIcon,
  GlobeAltIcon,
  SparklesIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline'

const benefits = [
  {
    icon: BoltIcon,
    text: 'Early access to new workshops and events'
  },
  {
    icon: ShieldCheckIcon,
    text: 'Exclusive cybersecurity resources and guides'
  },
  {
    icon: GlobeAltIcon,
    text: 'Weekly security news and threat updates'
  }
]

export function CTASection() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitted(true)
    setIsLoading(false)
    setEmail('')
    
    // Reset after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <section className="py-32 bg-gradient-to-br from-slate-950 via-gray-950 to-black relative overflow-hidden">
      {/* Next-Level Background Effects */}
      <div className="absolute inset-0">
        {/* Multi-layered gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(59,130,246,0.15)_0%,transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(168,85,247,0.12)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.08)_0%,transparent_60%)]" />
        
        {/* Mesh gradient overlay */}
        <div className="absolute inset-0 opacity-30"
             style={{
               background: `conic-gradient(from 0deg at 50% 50%, 
                 rgba(59,130,246,0.1) 0deg,
                 rgba(168,85,247,0.1) 60deg,
                 rgba(6,182,212,0.1) 120deg,
                 rgba(34,197,94,0.05) 180deg,
                 rgba(59,130,246,0.1) 240deg,
                 rgba(168,85,247,0.1) 300deg,
                 rgba(59,130,246,0.1) 360deg)`
             }} />
      </div>

      {/* Enhanced Animated Elements */}
      {isClient && (
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating particles with trails */}
          {[...Array(80)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute"
              style={{
                left: `${(i * 1.25) % 100}%`,
                top: `${(i * 1.75) % 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                x: [0, Math.sin(i) * 20, 0],
                opacity: [0.2, 1, 0.2],
                scale: [0.8, 1.4, 0.8],
              }}
              transition={{
                duration: 6 + (i % 4),
                repeat: Infinity,
                delay: (i % 10) * 0.2,
                ease: "easeInOut"
              }}
            >
              <div className={`w-1 h-1 rounded-full ${
                i % 4 === 0 ? 'bg-cyan-400/60' :
                i % 4 === 1 ? 'bg-blue-400/50' :
                i % 4 === 2 ? 'bg-purple-400/40' :
                'bg-green-400/30'
              }`}>
                <div className="absolute inset-0 rounded-full animate-pulse bg-current opacity-50" />
              </div>
            </motion.div>
          ))}

          {/* Geometric network connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="connectionGradientCTA" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            {[...Array(12)].map((_, i) => (
              <motion.line
                key={`connection-${i}`}
                x1={`${(i * 8.33) % 100}%`}
                y1={`${(i * 13) % 100}%`}
                x2={`${((i + 3) * 8.33) % 100}%`}
                y2={`${((i + 3) * 13) % 100}%`}
                stroke="url(#connectionGradientCTA)"
                strokeWidth="0.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: [0, 1, 0],
                  opacity: [0, 0.6, 0]
                }}
                transition={{
                  duration: 8 + (i % 3),
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut"
                }}
              />
            ))}
          </svg>

          {/* Advanced floating elements */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`advanced-shape-${i}`}
              className="absolute pointer-events-none"
              style={{
                left: `${(i * 8.33) % 100}%`,
                top: `${(i * 11) % 100}%`,
              }}
              animate={{
                rotate: [0, 360],
                scale: [0.8, 1.5, 0.8],
                x: [0, Math.cos(i) * 50, 0],
                y: [0, Math.sin(i) * 30, 0],
              }}
              transition={{
                duration: 25 + i * 2,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <div className={`w-8 h-8 border border-opacity-20 ${
                i % 3 === 0 ? 'border-cyan-400 bg-cyan-400/5' :
                i % 3 === 1 ? 'border-blue-400 bg-blue-400/5' :
                'border-purple-400 bg-purple-400/5'
              } backdrop-blur-sm`}
                   style={{ 
                     clipPath: i % 2 === 0 
                       ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                       : 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
                   }} />
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-8 py-4 text-sm font-medium text-cyan-300 backdrop-blur-lg mb-10 border border-cyan-400/30 shadow-lg shadow-cyan-500/20"
            >
              <SparklesIcon className="h-5 w-5 mr-3 animate-pulse text-cyan-300" />
              <span className="font-mono tracking-wide">Join the Elite Community</span>
              <RocketLaunchIcon className="h-5 w-5 ml-3 animate-bounce text-cyan-300" />
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="text-5xl lg:text-7xl xl:text-8xl font-black font-mono mb-10 leading-tight tracking-tighter"
            >
              <span className="block bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent mb-4">
                Ready to Level Up Your
              </span>
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
                Cybersecurity Skills?
              </span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl lg:text-2xl text-gray-300 mb-16 leading-relaxed max-w-4xl mx-auto"
            >
              Join Sri Lanka's most <span className="text-transparent bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text font-semibold">exclusive cybersecurity community</span> and get access to premium workshops, elite CTF events, 
              and high-level networking opportunities that will <span className="text-transparent bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text font-semibold">revolutionize your career</span> in cybersecurity.
            </motion.p>
          </motion.div>

          {/* Enhanced Benefits Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex flex-col items-center text-center space-y-4 p-8 rounded-3xl bg-gray-800/60 backdrop-blur-xl border border-gray-700/50 group-hover:border-cyan-400/40 transition-all duration-500 shadow-lg group-hover:shadow-2xl group-hover:shadow-cyan-500/10">
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 group-hover:from-cyan-500/20 group-hover:to-blue-500/20 transition-all duration-300">
                    <benefit.icon className="h-8 w-8 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                  </div>
                  <span className="text-gray-300 font-medium leading-relaxed group-hover:text-white transition-colors duration-300">
                    {benefit.text}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Newsletter Signup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative p-8 rounded-3xl bg-gray-800/60 backdrop-blur-xl border border-cyan-500/20 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-3xl" />
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-4 font-mono">
                  Get Weekly Security Updates
                </h3>
                <p className="text-gray-400 mb-8">
                  Subscribe to our newsletter for the latest cybersecurity trends, event announcements, and exclusive content.
                </p>

                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                      <EnvelopeIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </div>
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Subscribe</span>
                          <ArrowRightIcon className="h-4 w-4" />
                        </>
                      )}
                    </motion.button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center justify-center space-x-3 py-4"
                  >
                    <CheckCircleIcon className="h-8 w-8 text-green-400" />
                    <span className="text-green-400 font-semibold text-lg">
                      Successfully subscribed! Check your email.
                    </span>
                  </motion.div>
                )}

                <p className="text-xs text-gray-500 mt-4">
                  By subscribing, you agree to receive emails from VulnHat. You can unsubscribe at any time.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 bg-white text-gray-900 font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
            >
              <span>Join Community</span>
              <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
            >
              Explore Events
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}