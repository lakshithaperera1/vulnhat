'use client'

import Link from 'next/link'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { 
  AcademicCapIcon, 
  TrophyIcon, 
  BookOpenIcon,
  ArrowRightIcon,
  SparklesIcon,
  ShieldCheckIcon,
  CodeBracketIcon,
  UsersIcon,
  GlobeAltIcon,
  CpuChipIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline'

// Advanced Cybersecurity Canvas with Network Visualization
function CyberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const networkNodes = useRef<Array<{
    x: number
    y: number
    vx: number
    vy: number
    size: number
    opacity: number
    type: 'node' | 'hub' | 'data'
    pulsePhase: number
    color: string
    connections: number[]
  }>>([])
  const dataStreams = useRef<Array<{
    x: number
    y: number
    targetX: number
    targetY: number
    speed: number
    opacity: number
    color: string
    trail: Array<{x: number, y: number, opacity: number}>
  }>>([])
  const cyberGrid = useRef<Array<{
    x: number
    y: number
    intensity: number
    pulse: number
  }>>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initializeNetwork()
    }

    const initializeNetwork = () => {
      // Network Nodes
      const nodeCount = 20
      networkNodes.current = Array.from({ length: nodeCount }, (_, i) => {
        const type = i < 3 ? 'hub' : i < 15 ? 'node' : 'data'
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          size: type === 'hub' ? 8 : type === 'node' ? 4 : 2,
          opacity: Math.random() * 0.6 + 0.4,
          type,
          pulsePhase: Math.random() * Math.PI * 2,
          color: type === 'hub' ? '#06b6d4' : type === 'node' ? '#3b82f6' : '#8b5cf6',
          connections: []
        }
      })

      // Data Streams
      const streamCount = 12
      dataStreams.current = Array.from({ length: streamCount }, () => {
        const sourceNode = networkNodes.current[Math.floor(Math.random() * networkNodes.current.length)]
        const targetNode = networkNodes.current[Math.floor(Math.random() * networkNodes.current.length)]
        return {
          x: sourceNode.x,
          y: sourceNode.y,
          targetX: targetNode.x,
          targetY: targetNode.y,
          speed: Math.random() * 2 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          color: ['#06b6d4', '#3b82f6', '#8b5cf6', '#10b981'][Math.floor(Math.random() * 4)],
          trail: []
        }
      })

      // Cyber Grid Points
      const gridSize = 30
      cyberGrid.current = []
      for (let x = 0; x < canvas.width; x += gridSize) {
        for (let y = 0; y < canvas.height; y += gridSize) {
          cyberGrid.current.push({
            x,
            y,
            intensity: Math.random() * 0.3,
            pulse: Math.random() * Math.PI * 2
          })
        }
      }
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    let time = 0

    const animate = () => {
      time += 0.02
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw animated cyber grid
      ctx.globalAlpha = 0.1
      cyberGrid.current.forEach((point, i) => {
        point.pulse += 0.05
        const intensity = point.intensity + Math.sin(point.pulse + time) * 0.2
        
        if (intensity > 0.3) {
          const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, 20)
          gradient.addColorStop(0, `rgba(6, 182, 212, ${intensity})`)
          gradient.addColorStop(1, 'rgba(6, 182, 212, 0)')
          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(point.x, point.y, 15, 0, Math.PI * 2)
          ctx.fill()
        }
      })

      // Draw network connections with dynamic intensity
      ctx.globalAlpha = 0.3
      networkNodes.current.forEach((node, i) => {
        networkNodes.current.slice(i + 1).forEach((otherNode) => {
          const dx = node.x - otherNode.x
          const dy = node.y - otherNode.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 200) {
            const opacity = (200 - distance) / 200 * 0.4
            const gradient = ctx.createLinearGradient(node.x, node.y, otherNode.x, otherNode.y)
            gradient.addColorStop(0, node.color)
            gradient.addColorStop(1, otherNode.color)
            
            ctx.strokeStyle = gradient
            ctx.globalAlpha = opacity * (0.5 + Math.sin(time + distance * 0.01) * 0.3)
            ctx.lineWidth = node.type === 'hub' || otherNode.type === 'hub' ? 2 : 1
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(otherNode.x, otherNode.y)
            ctx.stroke()

            // Add data packet animations along connections
            if (Math.random() < 0.002) {
              const packetX = node.x + (otherNode.x - node.x) * Math.random()
              const packetY = node.y + (otherNode.y - node.y) * Math.random()
              
              ctx.globalAlpha = 0.8
              ctx.fillStyle = '#00ff88'
              ctx.beginPath()
              ctx.arc(packetX, packetY, 2, 0, Math.PI * 2)
              ctx.fill()
            }
          }
        })
      })

      // Update and draw network nodes
      networkNodes.current.forEach((node) => {
        // Update position
        node.x += node.vx
        node.y += node.vy
        node.pulsePhase += 0.1

        // Boundary wrapping
        if (node.x < 0) node.x = canvas.width
        if (node.x > canvas.width) node.x = 0
        if (node.y < 0) node.y = canvas.height
        if (node.y > canvas.height) node.y = 0

        // Draw node with pulsing effect
        const pulseScale = 1 + Math.sin(node.pulsePhase) * 0.3
        const currentSize = node.size * pulseScale

        // Outer glow
        ctx.globalAlpha = 0.6
        const glowGradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, currentSize * 4)
        glowGradient.addColorStop(0, node.color)
        glowGradient.addColorStop(1, 'transparent')
        ctx.fillStyle = glowGradient
        ctx.beginPath()
        ctx.arc(node.x, node.y, currentSize * 4, 0, Math.PI * 2)
        ctx.fill()

        // Main node
        ctx.globalAlpha = node.opacity
        ctx.fillStyle = node.color
        ctx.beginPath()
        ctx.arc(node.x, node.y, currentSize, 0, Math.PI * 2)
        ctx.fill()

        // Hub special effects
        if (node.type === 'hub') {
          ctx.globalAlpha = 0.8
          ctx.strokeStyle = node.color
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.arc(node.x, node.y, currentSize * 2, 0, Math.PI * 2)
          ctx.stroke()

          // Rotating rings for hubs
          ctx.save()
          ctx.translate(node.x, node.y)
          ctx.rotate(time * 2)
          ctx.strokeStyle = `${node.color}40`
          ctx.lineWidth = 1
          for (let i = 0; i < 6; i++) {
            ctx.beginPath()
            ctx.arc(0, 0, currentSize * 3 + i * 5, i * Math.PI / 3, (i + 1) * Math.PI / 3)
            ctx.stroke()
          }
          ctx.restore()
        }
      })

      // Update and draw data streams
      dataStreams.current.forEach((stream) => {
        // Update stream position
        const dx = stream.targetX - stream.x
        const dy = stream.targetY - stream.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance > 5) {
          stream.x += (dx / distance) * stream.speed
          stream.y += (dy / distance) * stream.speed

          // Add to trail
          stream.trail.push({ x: stream.x, y: stream.y, opacity: 1 })
          if (stream.trail.length > 15) {
            stream.trail.shift()
          }

          // Update trail opacity
          stream.trail.forEach((point, i) => {
            point.opacity = i / stream.trail.length
          })

          // Draw trail
          stream.trail.forEach((point, i) => {
            if (i > 0) {
              ctx.globalAlpha = point.opacity * 0.6
              ctx.strokeStyle = stream.color
              ctx.lineWidth = 3
              ctx.beginPath()
              ctx.moveTo(stream.trail[i - 1].x, stream.trail[i - 1].y)
              ctx.lineTo(point.x, point.y)
              ctx.stroke()
            }
          })

          // Draw stream head
          ctx.globalAlpha = 0.9
          ctx.fillStyle = stream.color
          ctx.beginPath()
          ctx.arc(stream.x, stream.y, 3, 0, Math.PI * 2)
          ctx.fill()

          // Glowing effect
          ctx.globalAlpha = 0.3
          const streamGlow = ctx.createRadialGradient(stream.x, stream.y, 0, stream.x, stream.y, 10)
          streamGlow.addColorStop(0, stream.color)
          streamGlow.addColorStop(1, 'transparent')
          ctx.fillStyle = streamGlow
          ctx.beginPath()
          ctx.arc(stream.x, stream.y, 10, 0, Math.PI * 2)
          ctx.fill()
        } else {
          // Reset stream to new random path
          const sourceNode = networkNodes.current[Math.floor(Math.random() * networkNodes.current.length)]
          const targetNode = networkNodes.current[Math.floor(Math.random() * networkNodes.current.length)]
          stream.x = sourceNode.x
          stream.y = sourceNode.y
          stream.targetX = targetNode.x
          stream.targetY = targetNode.y
          stream.trail = []
        }
      })

      // Add scanning effects
      if (Math.sin(time * 3) > 0.8) {
        ctx.globalAlpha = 0.1
        ctx.strokeStyle = '#00ff88'
        ctx.lineWidth = 2
        const scanY = (Math.sin(time) * 0.5 + 0.5) * canvas.height
        ctx.beginPath()
        ctx.moveTo(0, scanY)
        ctx.lineTo(canvas.width, scanY)
        ctx.stroke()
      }

      // Matrix-style code rain effect
      if (Math.random() < 0.1) {
        ctx.globalAlpha = 0.4
        ctx.fillStyle = '#00ff88'
        ctx.font = '12px monospace'
        const chars = '01'
        for (let i = 0; i < 5; i++) {
          const x = Math.random() * canvas.width
          const y = Math.random() * 50
          ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, y)
        }
      }

      ctx.globalAlpha = 1
      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
    />
  )
}

export function FeaturedSection() {
  const [isClient, setIsClient] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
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
  const headerOpacity = useTransform(smoothProgress, [0, 0.2, 0.4], [0, 1, 1])
  const cardsY = useTransform(smoothProgress, [0.1, 0.5], [150, -30])
  const cardsOpacity = useTransform(smoothProgress, [0.1, 0.3], [0, 1])
  const ctaY = useTransform(smoothProgress, [0.6, 1], [100, -20])
  const ctaOpacity = useTransform(smoothProgress, [0.6, 0.8], [0, 1])

  // Pre-calculate transform values for floating elements to avoid hooks in loops
  const floatingShapeTransforms = Array.from({ length: 15 }, (_, i) => 
    useTransform(scrollYProgress, [0, 1], [0, (i % 2 === 0 ? -100 : -200)])
  )
  
  const floatingIconTransforms = Array.from({ length: 6 }, (_, i) => 
    useTransform(scrollYProgress, [0, 1], [0, -150 + i * 20])
  )
  
  const particleTransforms = Array.from({ length: 25 }, (_, i) => 
    useTransform(scrollYProgress, [0, 1], [0, -300 + i * 12])
  )

  useEffect(() => {
    setIsClient(true)
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const features = [
    {
      icon: TrophyIcon,
      title: 'Elite CTF Competitions',
      description: 'Experience world-class Capture The Flag competitions with real-world scenarios, advanced challenges, and exclusive rewards for top performers.',
      href: '/ctf',
      gradient: 'from-amber-400 via-orange-500 to-red-500',
      bgGradient: 'from-amber-500/10 to-red-500/10',
      borderColor: 'border-amber-500/30',
      glowColor: 'shadow-amber-500/25',
      hoverGlow: 'group-hover:shadow-amber-500/40',
      tags: ['Competition', 'Skills Testing', 'Rewards'],
      stats: '3+ Events',
      delay: 0.1
    },
    {
      icon: AcademicCapIcon,
      title: 'Expert-Led Workshops',
      description: 'Learn from industry leaders through hands-on workshops covering penetration testing, incident response, and advanced threat analysis.',
      href: '/workshops',
      gradient: 'from-blue-400 via-cyan-500 to-purple-500',
      bgGradient: 'from-blue-500/10 to-purple-500/10',
      borderColor: 'border-blue-500/30',
      glowColor: 'shadow-blue-500/25',
      hoverGlow: 'group-hover:shadow-blue-500/40',
      tags: ['Learning', 'Hands-on', 'Certification'],
      stats: '3+ Sessions',
      delay: 0.2
    },
    {
      icon: LockClosedIcon,
      title: 'Advanced Security Labs',
      description: 'Access state-of-the-art virtual labs with realistic attack scenarios, malware analysis environments, and cutting-edge security tools.',
      href: '/labs',
      gradient: 'from-green-400 via-emerald-500 to-teal-500',
      bgGradient: 'from-green-500/10 to-teal-500/10',
      borderColor: 'border-green-500/30',
      glowColor: 'shadow-green-500/25',
      hoverGlow: 'group-hover:shadow-green-500/40',
      tags: ['Virtual Labs', 'Practical', 'Simulation'],
      stats: '24/7 Access',
      delay: 0.3
    },
  ]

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section ref={sectionRef} className="py-28 bg-gray-950 relative overflow-hidden">
      {/* Optimized Canvas Background with Parallax */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0"
      >
        {isClient && <CyberCanvas />}
      </motion.div>
      
      {/* Dark Cybersecurity Background Effects */}
      <div className="absolute inset-0">
        {/* Dark gradient overlay matching hero */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black" />
        
        {/* Cybersecurity radial gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_25%,rgba(6,182,212,0.1)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_75%,rgba(59,130,246,0.08)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.06)_0%,transparent_60%)]" />
        
        {/* Dark grid pattern */}
        <div className="absolute inset-0 opacity-20"
             style={{
               backgroundImage: `linear-gradient(rgba(6,182,212,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.1) 1px, transparent 1px)`,
               backgroundSize: '60px 60px'
             }} />
      </div>

      {/* Enhanced Dark Themed Floating Elements with Scroll Interaction */}
      {isClient && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Advanced cybersecurity floating shapes with scroll parallax */}
          {floatingShapeTransforms.map((transform, i) => (
            <motion.div
              key={`cyber-shape-${i}`}
              className="absolute"
              style={{
                left: `${(i * 6.67) % 100}%`,
                top: `${(i * 11) % 100}%`,
                y: transform,
              }}
              animate={{
                y: [0, -60, 0],
                rotate: [0, 360],
                scale: [0.6, 1.6, 0.6],
                opacity: [0.1, 0.8, 0.1],
                rotateY: [0, 180, 0],
              }}
              transition={{
                duration: 20 + i * 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3
              }}
              whileInView={{
                scale: [0.6, 1.8, 0.6],
                opacity: [0.1, 1, 0.1],
              }}
              viewport={{ once: false }}
            >
              <div className={`w-8 h-8 ${
                i % 5 === 0 ? 'bg-cyan-500/30 border border-cyan-400/50 shadow-cyan-400/30' :
                i % 5 === 1 ? 'bg-blue-500/30 border border-blue-400/50 shadow-blue-400/30' :
                i % 5 === 2 ? 'bg-purple-500/30 border border-purple-400/50 shadow-purple-400/30' :
                i % 5 === 3 ? 'bg-green-500/30 border border-green-400/50 shadow-green-400/30' :
                'bg-yellow-500/30 border border-yellow-400/50 shadow-yellow-400/30'
              } backdrop-blur-sm shadow-xl rounded-lg`}
                   style={{ 
                     clipPath: i % 4 === 0 
                       ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                       : i % 4 === 1
                       ? 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
                       : i % 4 === 2
                       ? 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
                       : 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)'
                   }} />
            </motion.div>
          ))}

          {/* Enhanced glowing cybersecurity icons with subtle effects */}
          {[CpuChipIcon, LockClosedIcon, ShieldCheckIcon, CodeBracketIcon, GlobeAltIcon, UsersIcon].map((Icon, i) => (
            <motion.div
              key={`glow-icon-${i}`}
              className="absolute"
              style={{
                left: `${10 + i * 15}%`,
                top: `${15 + i * 12}%`,
                y: floatingIconTransforms[i], // Use pre-calculated transform
              }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ 
                opacity: 1, 
                scale: 1,
                transition: { 
                  delay: i * 0.2,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }
              }}
              animate={{
                y: [0, -8, 0], // Reduced from -30 to -8
                rotate: [0, 3, -3, 0], // Reduced from 10/-10 to 3/-3
                scale: [1, 1.05, 1], // Reduced from 1.2 to 1.05
              }}
              transition={{
                duration: 15 + i * 3, // Slower animation
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{
                scale: 1.2, // Reduced from 1.5
                rotate: 180, // Reduced from 360
                transition: { duration: 0.3 }
              }}
            >
              <div className={`p-4 rounded-2xl transform-gpu ${
                i % 3 === 0 ? 'bg-gray-800/60 border border-cyan-500/20 shadow-lg shadow-cyan-500/10' :
                i % 3 === 1 ? 'bg-gray-800/60 border border-purple-500/20 shadow-lg shadow-purple-500/10' :
                'bg-gray-800/60 border border-blue-500/20 shadow-lg shadow-blue-500/10'
              } backdrop-blur-md`}>
                <Icon className={`h-6 w-6 ${
                  i % 3 === 0 ? 'text-cyan-400' :
                  i % 3 === 1 ? 'text-purple-400' :
                  'text-blue-400'
                }`} />
              </div>
            </motion.div>
          ))}

          {/* Scroll-responsive cyber particles */}
          {particleTransforms.map((transform, i) => (
            <motion.div
              key={`cyber-particle-${i}`}
              className="absolute w-1 h-1 rounded-full bg-cyan-400/60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                y: transform,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [0.5, 2, 0.5],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header with Scroll Animations */}
        <motion.div
          style={{ 
            y: headerY, 
            opacity: headerOpacity 
          }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center rounded-full bg-cyan-500/10 px-8 py-4 text-sm font-semibold text-cyan-400 backdrop-blur-sm mb-8 border border-cyan-500/20 shadow-lg shadow-cyan-500/10"
          >
            <ShieldCheckIcon className="h-5 w-5 mr-3" />
            <span className="font-mono tracking-wider">Elite Security Platform</span>
            <SparklesIcon className="h-5 w-5 ml-3 animate-pulse" />
          </motion.div>

          <h2 className="text-5xl lg:text-7xl font-black bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent mb-8 font-mono tracking-tight leading-tight">
            What We Offer
          </h2>
          
          <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Discover our <span className="text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text font-semibold">comprehensive cybersecurity platform</span> designed 
            for enthusiasts who demand excellence and innovation.
          </p>
        </motion.div>

        {/* Next-Level Professional Feature Cards with Advanced Scroll Animations */}
        <motion.div
          style={{ 
            y: cardsY, 
            opacity: cardsOpacity 
          }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-28"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ 
                opacity: 0, 
                y: 100,
                rotateX: 45,
                scale: 0.8
              }}
              whileInView={{ 
                opacity: 1, 
                y: 0,
                rotateX: 0,
                scale: 1
              }}
              transition={{ 
                duration: 0.8, 
                delay: feature.delay,
                ease: [0.22, 1, 0.36, 1],
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -20,
                rotateY: 5,
                scale: 1.02,
                transition: { 
                  duration: 0.3, 
                  ease: "easeOut",
                  type: "spring",
                  stiffness: 400
                }
              }}
              viewport={{ once: true, margin: "-100px" }}
              className="group relative perspective-1000"
            >
              {/* Advanced glow effects */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${feature.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-all duration-700`} />
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.bgGradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-70 transition-all duration-500`} />
              
              {/* Main card - Dark themed */}
              <div className={`relative h-full bg-gray-800/80 backdrop-blur-2xl rounded-3xl p-10 border-2 ${feature.borderColor} hover:border-opacity-80 transition-all duration-500 shadow-xl ${feature.hoverGlow} group-hover:shadow-3xl`}>
                
                {/* Header section */}
                <div className="flex items-start justify-between mb-8">
                  {/* Icon with advanced styling */}
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-400`} />
                    <div className={`relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${feature.gradient} rounded-3xl shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-400`}>
                      <feature.icon className="h-10 w-10 text-white" />
                    </div>
                  </div>
                  
                  {/* Stats badge */}
                  <div className={`px-4 py-2 bg-gray-700/60 rounded-2xl border ${feature.borderColor} backdrop-blur-sm`}>
                    <span className="text-sm font-bold text-gray-200">{feature.stats}</span>
                  </div>
                </div>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {feature.tags.map((tag, tagIndex) => (
                    <motion.span 
                      key={tagIndex}
                      whileHover={{ scale: 1.05 }}
                      className={`px-4 py-2 text-sm font-semibold rounded-full bg-gradient-to-r ${feature.bgGradient} ${feature.borderColor} border backdrop-blur-sm group-hover:border-opacity-80 transition-all duration-300`}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* Content */}
                <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-gray-100 transition-colors duration-300 leading-tight">
                  {feature.title}
                </h3>
                
                <p className="text-gray-300 mb-10 leading-relaxed text-lg font-medium">
                  {feature.description}
                </p>
                
                {/* CTA with enhanced styling */}
                <motion.div
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={feature.href}
                    className={`inline-flex items-center font-bold text-lg bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent group-hover:scale-105 transition-all duration-300`}
                  >
                    Explore Platform
                    <ArrowRightIcon className="ml-4 h-6 w-6 text-gray-600 group-hover:translate-x-3 group-hover:text-gray-800 transition-all duration-300" />
                  </Link>
                </motion.div>

                {/* Advanced decorative elements */}
                <div className={`absolute top-8 right-8 w-3 h-3 bg-gradient-to-r ${feature.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className={`absolute bottom-8 left-8 w-16 h-1 bg-gradient-to-r ${feature.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-x-4 group-hover:translate-x-0`} />
                
                {/* Floating micro-interactions */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                  <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-r ${feature.gradient} rounded-full opacity-0 group-hover:opacity-5 blur-3xl transition-all duration-700`} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced CTA Section with Scroll Animation */}
        <motion.div
          style={{ 
            y: ctaY, 
            opacity: ctaOpacity 
          }}
          className="relative"
        >
          <div className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 rounded-3xl p-12 lg:p-16 overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0" 
                   style={{ 
                     backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
                     backgroundSize: '40px 40px'
                   }} 
              />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <UsersIcon className="h-16 w-16 text-cyan-400 mx-auto mb-6" />
              </motion.div>

              <h3 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-mono">
                Ready to Join the Elite?
              </h3>
              
              <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-3xl mx-auto">
                Become part of Sri Lanka's most <span className="text-cyan-300 font-semibold">exclusive cybersecurity community</span> and 
                accelerate your journey to becoming a security expert.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/workshops"
                    className="inline-flex items-center justify-center px-10 py-4 bg-white text-gray-900 font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                  >
                    <AcademicCapIcon className="h-5 w-5 mr-3" />
                    Browse Workshops
                    <ArrowRightIcon className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/ctf"
                    className="inline-flex items-center justify-center px-10 py-4 border-2 border-white/30 text-white font-bold rounded-2xl backdrop-blur-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300 group"
                  >
                    <TrophyIcon className="h-5 w-5 mr-3 group-hover:text-yellow-300 transition-colors duration-300" />
                    Join CTF Events
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}