'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { 
  StarIcon, 
  BuildingOfficeIcon,
  UserIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/solid'
import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline'

export function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  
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
  const backgroundY = useTransform(smoothProgress, [0, 1], ["0%", "40%"])
  const headerY = useTransform(smoothProgress, [0, 0.3], [80, -40])
  const headerOpacity = useTransform(smoothProgress, [0, 0.2], [0, 1])
  const testimonialY = useTransform(smoothProgress, [0.1, 0.7], [150, -50])
  const testimonialOpacity = useTransform(smoothProgress, [0.1, 0.4], [0, 1])

  const testimonials = [
    {
      quote: "As the CEO of Techzaz Networks (Pvt) Ltd, I am truly impressed with the professionalism and expertise of Vuln Hat. Their dedication to advancing cybersecurity awareness through CTF events, workshops, and innovative security projects is remarkable. Vuln Hat has continuously demonstrated a strong commitment to empowering the next generation of cybersecurity enthusiasts, while also contributing to building more resilient digital environments. We value their vision, passion, and technical excellence, and we are proud to acknowledge Vuln Hat as a trusted force in the cybersecurity community.",
      author: "SAEED AHAMED",
      title: "Director/CEO",
      company: "Techzaz Networks (Pvt) Ltd",
      image: "/saeed.jpeg"
    },
    {
      quote: "As an Assistant Lecturer at ESOFT, I have had the chance to observe the work of Vuln Hat, and I am genuinely impressed by their dedication to advancing cybersecurity awareness. Their CTF events, workshops, and hands-on projects not only help students develop technical skills but also inspire them to think critically about building secure digital environments. What I appreciate most is their commitment to empowering young learners and fostering a strong cybersecurity culture. Vuln Hat's vision and passion make them a valuable force in shaping the next generation of professionals in this field.",
      author: "ANUSHANGA WANNISINGHE",
      title: "Assistant Lecturer",
      company: "ESOFT",
      image: "/Anushanga.jpeg"
    }
  ]

  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  // Auto-rotate testimonials every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === testimonials.length - 1 ? 0 : prev + 1
      )
    }, 8000) // 8 seconds

    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <section ref={sectionRef} className="py-20 bg-gray-950 relative overflow-hidden">
      {/* Enhanced Background Effects with Parallax */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,rgba(59,130,246,0.08)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_70%,rgba(34,197,94,0.06)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.04)_0%,transparent_70%)]" />
      </motion.div>
      
      {/* Animated Cyber Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <motion.div 
          className="absolute inset-0" 
          animate={{
            backgroundPosition: ['0px 0px', '50px 50px', '0px 0px']
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ 
            backgroundImage: `linear-gradient(rgba(6,182,212,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} 
        />
      </div>

      {/* Floating Data Streams */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`data-stream-${i}`}
            className="absolute"
            style={{
              left: `${(i * 12.5) % 100}%`,
              top: `${(i * 15) % 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 12 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          >
            <div className={`w-2 h-2 rounded-full ${
              i % 3 === 0 ? 'bg-cyan-400/60' :
              i % 3 === 1 ? 'bg-green-400/60' :
              'bg-purple-400/60'
            } shadow-lg`} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <ChatBubbleLeftRightIcon className="h-5 w-5 mr-3" />
            <span className="font-mono tracking-wider">Industry Recognition</span>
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
            Trusted by Industry Leaders
          </motion.h2>
          
          <motion.p 
            className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Hear from <span className="text-transparent bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text font-semibold">cybersecurity professionals</span> who 
            recognize our commitment to excellence and innovation.
          </motion.p>
        </motion.div>

        {/* Revolutionary Holographic Testimonial */}
        <motion.div 
          style={{ 
            y: testimonialY, 
            opacity: testimonialOpacity 
          }}
          className="max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ 
              opacity: 0, 
              scale: 0.8,
              rotateX: 45,
              y: 100
            }}
            whileInView={{ 
              opacity: 1, 
              scale: 1,
              rotateX: 0,
              y: 0
            }}
            transition={{ 
              duration: 1.2,
              type: "spring",
              stiffness: 80,
              damping: 20
            }}
            whileHover={{ 
              scale: 1.03,
              rotateY: 2,
              z: 30,
              transition: { duration: 0.5 }
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            viewport={{ once: true }}
            className="group perspective-1000 transform-gpu"
          >
            {/* Outer holographic rings */}
            <motion.div 
              className="absolute -inset-6 rounded-3xl border-2 border-cyan-400/20 opacity-0 group-hover:opacity-100"
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
            />
            
            <motion.div 
              className="absolute -inset-3 rounded-3xl border border-blue-400/30 opacity-0 group-hover:opacity-100"
              animate={{ 
                rotate: [360, 0],
                scale: [1.01, 0.99, 1.01]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }}
            />

            {/* Main holographic testimonial panel */}
            <div className="relative bg-black/60 backdrop-blur-3xl border border-cyan-500/30 rounded-3xl p-12 overflow-hidden group-hover:border-cyan-400/60 transition-all duration-700">
              
              {/* Advanced scan lines */}
              <motion.div 
                className="absolute inset-0 opacity-20"
                animate={{
                  backgroundPosition: ['0px 0px', '0px 120px']
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  background: `repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 3px,
                    rgba(6, 182, 212, 0.08) 3px,
                    rgba(6, 182, 212, 0.08) 6px
                  )`
                }}
              />

              {/* Holographic noise overlay */}
              <div className="absolute inset-0 opacity-30 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5" />
              
              {/* Data stream effects */}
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
              <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-cyan-400/60" />
              <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-cyan-400/60" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-cyan-400/60" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-cyan-400/60" />

              <motion.div 
                className="relative z-10"
                key={currentTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                {/* Quote section */}
                <div className="mb-12">
                  {/* Quote icon */}
                  <motion.div 
                    className="mb-8"
                    animate={isHovered ? {
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.1, 1]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ChatBubbleLeftRightIcon className="h-16 w-16 text-cyan-400/80 mx-auto" />
                  </motion.div>

                  {/* Quote text */}
                  <motion.blockquote 
                    className="text-xl lg:text-2xl text-gray-200 leading-relaxed font-light italic text-center max-w-4xl mx-auto"
                    animate={{
                      opacity: [0.9, 1, 0.9]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    "{testimonials[currentTestimonial].quote}"
                  </motion.blockquote>
                </div>

                {/* Author section */}
                <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8">
                  {/* Profile image with holographic frame */}
                  <motion.div 
                    className="relative"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div 
                      className="absolute -inset-2 rounded-full border-2 border-cyan-400/50"
                      animate={{ 
                        rotate: [0, 360],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{ 
                        rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                        scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                      }}
                    />
                    <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-cyan-500/30 shadow-2xl shadow-cyan-500/25">
                      <Image
                        src={testimonials[currentTestimonial].image}
                        alt={testimonials[currentTestimonial].author}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </motion.div>

                  {/* Author details */}
                  <div className="text-center md:text-left">
                    <motion.h3 
                      className="text-2xl font-bold font-mono bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent mb-2"
                      animate={{
                        textShadow: [
                          '0 0 10px rgba(6, 182, 212, 0.3)',
                          '0 0 20px rgba(6, 182, 212, 0.6)',
                          '0 0 10px rgba(6, 182, 212, 0.3)'
                        ]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      {testimonials[currentTestimonial].author}
                    </motion.h3>
                    <p className="text-cyan-200/80 font-semibold text-lg mb-1">
                      {testimonials[currentTestimonial].title}
                    </p>
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <BuildingOfficeIcon className="h-5 w-5 text-cyan-400/60" />
                      <p className="text-cyan-300/70 font-mono text-sm">
                        {testimonials[currentTestimonial].company}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Rating stars */}
                <motion.div 
                  className="flex justify-center mt-8 space-x-1"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 10, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut"
                      }}
                    >
                      <StarIcon className="h-6 w-6 text-yellow-400" />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Trust indicator */}
                <motion.div 
                  className="flex items-center justify-center mt-6 space-x-2"
                  animate={{
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <ShieldCheckIcon className="h-5 w-5 text-green-400" />
                  <span className="text-green-400 text-sm uppercase tracking-wider font-mono">
                    VERIFIED TESTIMONIAL
                  </span>
                </motion.div>

                {/* Testimonial Navigation */}
                <div className="flex items-center justify-center mt-8 space-x-4">
                  {testimonials.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                        currentTestimonial === index
                          ? 'bg-cyan-400 border-cyan-400 shadow-lg shadow-cyan-400/50'
                          : 'border-cyan-400/50 hover:border-cyan-400'
                      }`}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      animate={currentTestimonial === index ? {
                        scale: [1, 1.2, 1],
                      } : {}}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>


              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Spectacular Cyber Space Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-32 relative"
        >
          {/* Cyber Space Container */}
          <div className="relative h-80 rounded-3xl overflow-hidden bg-black/40 backdrop-blur-2xl border border-cyan-500/20">
            
            {/* Animated Cybersecurity Network Visualization */}
            <div className="absolute inset-0">
              {/* Matrix Rain Effect */}
              <div className="absolute inset-0 overflow-hidden">
                {[
                  { chars: ['1', '0', '1', '0', 'A', '1', '0', 'B', '1', '0', '1', 'C', '0', '1', '0'], duration: 4, delay: 0 },
                  { chars: ['0', '1', 'D', '0', '1', '0', 'E', '1', '0', '1', '0', 'F', '1', '0', '1'], duration: 5, delay: 1 },
                  { chars: ['1', 'G', '0', '1', '0', 'H', '1', '0', '1', '0', 'I', '1', '0', '1', '0'], duration: 6, delay: 2 },
                  { chars: ['0', '1', '0', 'J', '1', '0', '1', 'K', '0', '1', '0', '1', 'L', '0', '1'], duration: 4.5, delay: 0.5 },
                  { chars: ['1', '0', 'M', '1', '0', '1', 'N', '0', '1', '0', 'O', '1', '0', '1', '0'], duration: 5.5, delay: 1.5 },
                  { chars: ['0', 'P', '1', '0', '1', 'Q', '0', '1', '0', 'R', '1', '0', '1', '0', '1'], duration: 3.5, delay: 2.5 },
                  { chars: ['1', '0', '1', 'S', '0', '1', '0', 'T', '1', '0', '1', 'U', '0', '1', '0'], duration: 6.5, delay: 0.2 },
                  { chars: ['0', '1', 'V', '0', '1', '0', 'W', '1', '0', 'X', '1', '0', '1', 'Y', '0'], duration: 4.2, delay: 1.8 },
                  { chars: ['1', 'Z', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0'], duration: 5.8, delay: 3.2 },
                  { chars: ['0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0'], duration: 3.8, delay: 4.1 },
                  { chars: ['1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1'], duration: 7, delay: 2.3 },
                  { chars: ['0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0'], duration: 4.8, delay: 3.7 },
                  { chars: ['1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1'], duration: 5.2, delay: 1.1 },
                  { chars: ['0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0'], duration: 6.3, delay: 4.5 },
                  { chars: ['1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1'], duration: 3.9, delay: 0.8 },
                  { chars: ['0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0'], duration: 4.7, delay: 2.9 },
                  { chars: ['1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1'], duration: 5.9, delay: 1.6 },
                  { chars: ['0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0'], duration: 4.4, delay: 3.8 },
                  { chars: ['1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1'], duration: 6.1, delay: 0.7 },
                  { chars: ['0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0'], duration: 4.9, delay: 4.2 }
                ].map((column, i) => (
                  <motion.div
                    key={`matrix-${i}`}
                    className="absolute top-0 font-mono text-cyan-400/40 text-xs select-none"
                    style={{
                      left: `${(i * 5) % 100}%`,
                    }}
                    animate={{
                      y: [-50, 400],
                      opacity: [0, 1, 0]
                    }}
                    transition={{
                      duration: column.duration,
                      repeat: Infinity,
                      delay: column.delay,
                      ease: "linear"
                    }}
                  >
                    {column.chars.map((char, j) => (
                      <div key={j} className="leading-4">{char}</div>
                    ))}
                  </motion.div>
                ))}
              </div>

              {/* Floating Network Nodes */}
              <div className="absolute inset-0">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={`node-${i}`}
                    className="absolute"
                    style={{
                      left: `${15 + (i * 7) % 70}%`,
                      top: `${20 + (i * 12) % 60}%`,
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0.8, 0.3],
                      rotate: [0, 180, 360]
                    }}
                    transition={{
                      duration: 4 + i * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3
                    }}
                  >
                    <div className={`w-3 h-3 rounded-full ${
                      i % 4 === 0 ? 'bg-cyan-400' :
                      i % 4 === 1 ? 'bg-blue-400' :
                      i % 4 === 2 ? 'bg-purple-400' :
                      'bg-green-400'
                    } shadow-lg`} />
                    
                    {/* Pulsing rings around nodes */}
                    <motion.div
                      className={`absolute inset-0 rounded-full border ${
                        i % 4 === 0 ? 'border-cyan-400/50' :
                        i % 4 === 1 ? 'border-blue-400/50' :
                        i % 4 === 2 ? 'border-purple-400/50' :
                        'border-green-400/50'
                      }`}
                      animate={{
                        scale: [1, 3, 1],
                        opacity: [0.8, 0, 0.8]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeOut",
                        delay: i * 0.2
                      }}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Dynamic Connection Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {[...Array(8)].map((_, i) => (
                  <motion.line
                    key={`line-${i}`}
                    x1={`${20 + i * 15}%`}
                    y1={`${30 + i * 8}%`}
                    x2={`${60 + i * 10}%`}
                    y2={`${70 - i * 7}%`}
                    stroke={`${i % 2 === 0 ? 'rgb(6, 182, 212)' : 'rgb(168, 85, 247)'}`}
                    strokeWidth="2"
                    strokeOpacity="0"
                    animate={{
                      strokeOpacity: [0, 0.6, 0],
                      pathLength: [0, 1, 0]
                    }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.4
                    }}
                  />
                ))}
              </svg>

              {/* Cyber HUD Elements */}
              <div className="absolute inset-4">
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-cyan-400/60" />
                <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-cyan-400/60" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-cyan-400/60" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-cyan-400/60" />

                {/* Scanning line */}
                <motion.div 
                  className="absolute left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                  animate={{
                    top: ['0%', '100%', '0%']
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>

              {/* Central Holographic Display */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                >
                  <motion.div
                    className="text-4xl font-black font-mono bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4"
                    animate={{
                      backgroundPosition: ['0%', '100%', '0%']
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      backgroundSize: '200% 100%'
                    }}
                  >
                    SYSTEM SECURE
                  </motion.div>
                  <motion.div 
                    className="text-cyan-300/80 font-mono text-sm tracking-wider"
                    animate={{
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    Network Status: PROTECTED
                  </motion.div>
                </motion.div>
              </div>

              {/* Floating Security Icons */}
              <div className="absolute inset-0">
                {[ShieldCheckIcon, UserIcon, BuildingOfficeIcon].map((Icon, i) => (
                  <motion.div
                    key={`security-icon-${i}`}
                    className="absolute"
                    style={{
                      left: `${25 + i * 25}%`,
                      top: `${15 + i * 15}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 5 + i * 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.8
                    }}
                  >
                    <Icon className={`h-8 w-8 ${
                      i === 0 ? 'text-green-400/60' :
                      i === 1 ? 'text-cyan-400/60' :
                      'text-purple-400/60'
                    }`} />
                  </motion.div>
                ))}
              </div>

              {/* Energy Pulse Effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent"
                animate={{
                  x: ['-100%', '100%']
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </div>

          {/* Space Description */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 font-mono">
              Cybersecurity Network Visualization
            </h3>
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Experience our <span className="text-cyan-400 font-semibold">real-time security monitoring</span> system 
              that protects and empowers the cybersecurity community with advanced threat detection and network analysis.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}