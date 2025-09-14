'use client'

import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { 
  EnvelopeIcon, 
  CheckIcon, 
  ShieldCheckIcon,
  BellAlertIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline'
import { 
  RocketLaunchIcon,
  LockClosedIcon,
  CpuChipIcon
} from '@heroicons/react/24/solid'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Advanced scroll animations
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Smooth spring animations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Transform values for parallax effects
  const backgroundY = useTransform(smoothProgress, [0, 1], ["0%", "50%"])
  const headerY = useTransform(smoothProgress, [0, 0.3], [100, -50])
  const headerOpacity = useTransform(smoothProgress, [0, 0.2], [0, 1])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) return
    
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
      setEmail('')
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
      }, 3000)
    }, 1000)
  }

  return (
    <section ref={sectionRef} className="py-20 bg-gray-950 relative overflow-hidden">
      {/* Enhanced Background Effects with Parallax */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(59,130,246,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(34,197,94,0.10)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.08)_0%,transparent_80%)]" />
      </motion.div>
      
      {/* Animated Cyber Grid Background */}
      <div className="absolute inset-0 opacity-15">
        <motion.div 
          className="absolute inset-0" 
          animate={{
            backgroundPosition: ['0px 0px', '60px 60px', '0px 0px']
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ 
            backgroundImage: `linear-gradient(rgba(6,182,212,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} 
        />
      </div>

      {/* Floating Security Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[ShieldCheckIcon, LockClosedIcon, CpuChipIcon, BellAlertIcon, GlobeAltIcon, RocketLaunchIcon].map((Icon, i) => (
          <motion.div
            key={`security-icon-${i}`}
            className="absolute"
            style={{
              left: `${10 + (i * 15) % 80}%`,
              top: `${15 + (i * 20) % 70}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              scale: [0.8, 1.2, 0.8],
              opacity: [0.2, 0.6, 0.2]
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5
            }}
          >
            <Icon className={`h-8 w-8 ${
              i % 3 === 0 ? 'text-cyan-400/30' :
              i % 3 === 1 ? 'text-green-400/30' :
              'text-purple-400/30'
            }`} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          style={{ 
            y: headerY, 
            opacity: headerOpacity 
          }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center rounded-full bg-cyan-500/10 px-8 py-4 text-sm font-semibold text-cyan-400 backdrop-blur-sm mb-8 border border-cyan-500/20 shadow-lg shadow-cyan-500/10"
          >
            <BellAlertIcon className="h-5 w-5 mr-3" />
            <span className="font-mono tracking-wider">Stay Connected</span>
            <motion.div 
              className="w-2 h-2 bg-cyan-400 rounded-full ml-3"
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
          
          <motion.h2 
            className="text-4xl lg:text-6xl font-black bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent mb-8 font-mono tracking-tight leading-tight"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Stay Ahead of Threats
          </motion.h2>
          
          <motion.p 
            className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Join our <span className="text-transparent bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text font-semibold">elite security network</span> and 
            receive cutting-edge cybersecurity intelligence directly to your inbox.
          </motion.p>
        </motion.div>

        {/* Main Newsletter Form */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            className="group perspective-1000 transform-gpu"
            whileHover={{ 
              scale: 1.02,
              rotateY: 2,
              transition: { duration: 0.5 }
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
          >
            {/* Outer holographic rings */}
            <motion.div 
              className="absolute -inset-4 rounded-3xl border-2 border-cyan-400/20 opacity-0 group-hover:opacity-100"
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.01, 1]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }}
            />

            {/* Main form panel */}
            <div className="relative bg-black/60 backdrop-blur-3xl border border-cyan-500/30 rounded-3xl p-12 overflow-hidden group-hover:border-cyan-400/60 transition-all duration-700">
              
              {/* Holographic scan lines */}
              <motion.div 
                className="absolute inset-0 opacity-20"
                animate={{
                  backgroundPosition: ['0px 0px', '0px 150px']
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  background: `repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 4px,
                    rgba(6, 182, 212, 0.08) 4px,
                    rgba(6, 182, 212, 0.08) 8px
                  )`
                }}
              />

              {/* Data stream effect */}
              <motion.div 
                className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-0 group-hover:opacity-100"
                animate={{
                  x: ['-100%', '100%']
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Corner HUD elements */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-400/60" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400/60" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-400/60" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-400/60" />

              <div className="relative z-10">
                {/* Form */}
                <motion.form
                  onSubmit={handleSubmit}
                  className="max-w-2xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1 relative">
                      <motion.div
                        className="absolute left-4 top-1/2 transform -translate-y-1/2"
                        animate={isHovered ? {
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1]
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <EnvelopeIcon className="h-6 w-6 text-cyan-400/80" />
                      </motion.div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your secure email address"
                        className="w-full pl-14 pr-6 py-4 rounded-2xl border-2 border-cyan-500/30 bg-black/40 backdrop-blur-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400/60 transition-all duration-300 font-mono text-lg"
                        required
                        disabled={isLoading || isSubmitted}
                      />
                      
                      {/* Input glow effect */}
                      <motion.div 
                        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 -z-10"
                        animate={{
                          opacity: email ? [0, 0.3, 0] : 0
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    </div>
                    
                    <motion.button
                      type="submit"
                      disabled={isLoading || isSubmitted}
                      className={`px-10 py-4 rounded-2xl font-bold font-mono text-lg transition-all duration-300 transform ${
                        isSubmitted
                          ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                          : 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:from-cyan-300 hover:to-blue-400 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40'
                      } disabled:opacity-70 disabled:cursor-not-allowed`}
                      whileTap={{ scale: 0.95 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <motion.div 
                            className="w-5 h-5 border-2 border-black border-t-transparent rounded-full mr-3"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          ENCRYPTING...
                        </div>
                      ) : isSubmitted ? (
                        <div className="flex items-center">
                          <CheckIcon className="h-5 w-5 mr-3" />
                          SECURED!
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <RocketLaunchIcon className="h-5 w-5 mr-3" />
                          JOIN NETWORK
                        </div>
                      )}
                    </motion.button>
                  </div>
                </motion.form>

                {/* Privacy notice */}
                <motion.div
                  className="flex items-center justify-center mt-6 space-x-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                >
                  <LockClosedIcon className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm font-mono tracking-wider">
                    SECURE • ENCRYPTED • NO SPAM
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Enhanced Benefits Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
        >
          {[
            {
              icon: ShieldCheckIcon,
              title: "Threat Intelligence",
              description: "Real-time security alerts and vulnerability reports",
              color: "cyan"
            },
            {
              icon: RocketLaunchIcon,
              title: "Exclusive Access",
              description: "Early registration for CTFs and premium workshops",
              color: "green"
            },
            {
              icon: CpuChipIcon,
              title: "Advanced Resources",
              description: "Cutting-edge tools and techniques from security experts",
              color: "purple"
            }
          ].map((benefit, i) => (
            <motion.div
              key={benefit.title}
              className="group relative"
              initial={{ opacity: 0, y: 30, rotateX: 30 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.7 + i * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
            >
              {/* Holographic ring */}
              <motion.div 
                className={`absolute -inset-2 rounded-2xl border-2 border-${benefit.color}-400/30 opacity-0 group-hover:opacity-100`}
                animate={{ 
                  rotate: [0, 360],
                }}
                transition={{ 
                  rotate: { duration: 15 + i * 5, repeat: Infinity, ease: "linear" }
                }}
              />
              
              <div className={`relative bg-black/50 backdrop-blur-2xl border border-${benefit.color}-500/30 rounded-2xl p-8 text-center group-hover:border-${benefit.color}-400/60 transition-all duration-500`}>
                <motion.div 
                  className="mb-6"
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 4 + i,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <benefit.icon className={`h-12 w-12 mx-auto text-${benefit.color}-400`} />
                </motion.div>
                
                <h3 className={`text-xl font-bold font-mono text-${benefit.color}-300 mb-4`}>
                  {benefit.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}