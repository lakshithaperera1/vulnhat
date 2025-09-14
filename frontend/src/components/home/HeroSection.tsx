'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ShieldCheckIcon, 
  TrophyIcon, 
  AcademicCapIcon,
  ArrowRightIcon,
  PlayIcon
} from '@heroicons/react/24/outline'

export function HeroSection() {
  const [currentStats, setCurrentStats] = useState({
    members: 0,
    events: 0,
    workshops: 0,
  })
  const [isClient, setIsClient] = useState(false)

  // Set client-side rendering flag
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Fetch real stats from API and animate
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch real statistics from API
        const [usersRes, eventsRes, workshopsRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/count`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/ctf/count`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/workshops/count`)
        ])

        const targets = {
          members: usersRes.ok ? await usersRes.json().then(data => data.count || 15) : 15,
          events: eventsRes.ok ? await eventsRes.json().then(data => data.count || 3) : 3,
          workshops: workshopsRes.ok ? await workshopsRes.json().then(data => data.count || 3) : 3,
        }

        // Animate the numbers
        const duration = 2000
        const steps = 60
        let current = 0

        const timer = setInterval(() => {
          current++
          const progress = current / steps

          setCurrentStats({
            members: Math.floor(targets.members * progress),
            events: Math.floor(targets.events * progress),
            workshops: Math.floor(targets.workshops * progress),
          })

          if (current >= steps) {
            clearInterval(timer)
            setCurrentStats(targets)
          }
        }, duration / steps)
      } catch (error) {
        console.error('Failed to fetch stats:', error)
        // Fallback to default values if API fails
        setCurrentStats({ members: 15, events: 3, workshops: 3 })
      }
    }

    const timeout = setTimeout(fetchStats, 500)
    return () => clearTimeout(timeout)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background - Video with Fallback */}
      <div className="absolute inset-0 w-full h-full">
        {/* Fallback gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-black" />
        
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover z-10"
          style={{ display: 'block' }}
        >
          <source src="/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] z-20" />
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 z-30" />
      </div>
      
      {/* Next-Level Floating Elements */}
      {isClient && (
        <div className="absolute inset-0 overflow-hidden">
          {/* Animated Network Nodes */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`node-${i}`}
              animate={{
                x: [0, (i * 37) % 200 - 100, 0],
                y: [0, (i * 53) % 200 - 100, 0],
                scale: [1, 1.5, 1],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 8 + (i % 4),
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
              className="absolute"
              style={{
                left: `${(i * 13) % 100}%`,
                top: `${(i * 17) % 100}%`,
              }}
            >
              <div className="w-4 h-4 bg-cyan-400/60 rounded-full shadow-lg shadow-cyan-400/50">
                <div className="absolute inset-0 bg-cyan-400/30 rounded-full animate-ping" />
              </div>
            </motion.div>
          ))}

          {/* Glowing Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="connectionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#0080ff" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#8000ff" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            {[...Array(6)].map((_, i) => (
              <motion.line
                key={`line-${i}`}
                x1={`${(i * 23) % 100}%`}
                y1={`${(i * 31) % 100}%`}
                x2={`${((i + 1) * 41) % 100}%`}
                y2={`${((i + 1) * 47) % 100}%`}
                stroke="url(#connectionGrad)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: [0, 1, 0],
                  opacity: [0, 0.8, 0]
                }}
                transition={{
                  duration: 4 + (i % 3),
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut"
                }}
              />
            ))}
          </svg>

          {/* Hexagonal Tech Elements */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={`hex-${i}`}
              animate={{
                rotate: [0, 360],
                scale: [0.8, 1.2, 0.8],
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{
                duration: 20 + (i * 3),
                repeat: Infinity,
                ease: "linear",
                delay: i * 1.2,
              }}
              className="absolute"
              style={{
                left: `${(i * 19) % 100}%`,
                top: `${(i * 27) % 100}%`,
              }}
            >
              <div className="w-12 h-12 border-2 border-blue-400/20 transform rotate-45" 
                   style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)' }} />
            </motion.div>
          ))}

          {/* Binary Rain Effect */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={`binary-${i}`}
              initial={{ y: -50, opacity: 0 }}
              animate={{ 
                y: [0, 800, 850],
                opacity: [0, 0.4, 0]
              }}
              transition={{
                duration: 6 + (i % 4),
                repeat: Infinity,
                delay: i * 0.3,
                ease: "linear"
              }}
              className="absolute text-green-400/20 font-mono text-xs select-none"
              style={{
                left: `${(i * 7) % 100}%`,
              }}
            >
              {Array.from({length: 20}, (_, j) => (i + j) % 2).join('')}
            </motion.div>
          ))}

          {/* Pulse Rings */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`pulse-${i}`}
              animate={{
                scale: [0, 4],
                opacity: [0.8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 1.3,
                ease: "easeOut"
              }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <div className="w-4 h-4 border border-cyan-400/30 rounded-full" />
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative z-40">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm mb-8 border border-white/20 shadow-lg">
                <ShieldCheckIcon className="h-4 w-4 mr-2" />
                Sri Lanka's Premier Cybersecurity Community
              </div>
            </motion.div>

            <motion.h1 
              variants={itemVariants} 
              className="text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-8xl mb-6 leading-tight font-mono"
              style={{ 
                fontFamily: "'JetBrains Mono', 'Fira Code', 'Monaco', 'Cascadia Code', monospace",
                textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 0 40px rgba(255,255,255,0.1)'
              }}
            >
              <span className="block mb-2">Master</span>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse block mb-2">
                Cybersecurity
              </span>
              <span className="block text-gray-200">with VulnHat</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants} 
              className="mt-8 text-lg leading-8 text-gray-200 sm:text-xl max-w-3xl mx-auto font-medium"
              style={{ 
                fontFamily: "'Inter', 'SF Pro Display', system-ui, sans-serif",
                textShadow: '0 2px 10px rgba(0,0,0,0.5)'
              }}
            >
              Join Sri Lanka's most <span className="text-white font-semibold">vibrant cybersecurity community</span>. 
              Learn from experts, compete in <span className="text-cyan-300 font-semibold">CTF events</span>, 
              attend hands-on <span className="text-blue-300 font-semibold">workshops</span>, and build your career in information security.
            </motion.p>

            <motion.div variants={itemVariants} className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/workshops"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-10 py-4 text-base font-bold text-gray-900 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/25 shadow-lg"
                style={{ fontFamily: "'SF Pro Display', 'Inter', system-ui, sans-serif" }}
              >
                <span className="relative z-10 flex items-center">
                  <AcademicCapIcon className="h-5 w-5 mr-3" />
                  Explore Workshops
                  <ArrowRightIcon className="ml-3 h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-50 via-white to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>

              <Link
                href="/ctf-events"
                className="group inline-flex items-center justify-center rounded-full border-2 border-white/40 bg-white/15 px-10 py-4 text-base font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/25 hover:scale-105 hover:border-white/60 shadow-lg"
                style={{ fontFamily: "'SF Pro Display', 'Inter', system-ui, sans-serif" }}
              >
                <TrophyIcon className="h-5 w-5 mr-3 group-hover:text-yellow-300 transition-colors duration-300" />
                Join CTF Events
              </Link>
            </motion.div>

            {/* Enhanced Stats */}
            <motion.div variants={itemVariants} className="mt-20 grid grid-cols-3 gap-8 sm:gap-16">
              <div className="text-center group">
                <motion.div 
                  className="text-3xl sm:text-5xl font-bold text-white mb-2"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {currentStats.members}+
                </motion.div>
                <div className="text-gray-300 text-sm sm:text-base font-medium">Active Members</div>
                <div className="w-12 h-1 bg-gradient-to-r from-transparent via-white to-transparent mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-center group">
                <motion.div 
                  className="text-3xl sm:text-5xl font-bold text-white mb-2"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {currentStats.events}+
                </motion.div>
                <div className="text-gray-300 text-sm sm:text-base font-medium">CTF Events</div>
                <div className="w-12 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-center group">
                <motion.div 
                  className="text-3xl sm:text-5xl font-bold text-white mb-2"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {currentStats.workshops}+
                </motion.div>
                <div className="text-gray-300 text-sm sm:text-base font-medium">Workshops</div>
                <div className="w-12 h-1 bg-gradient-to-r from-transparent via-orange-400 to-transparent mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>



          </motion.div>
        </div>

        {/* Enhanced Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-auto text-gray-50 dark:text-gray-900"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.8" />
                <stop offset="50%" stopColor="currentColor" stopOpacity="1" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path
              fill="url(#waveGradient)"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,85.3C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}