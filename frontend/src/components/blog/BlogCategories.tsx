'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  FolderIcon, 
  ShieldCheckIcon,
  CpuChipIcon 
} from '@heroicons/react/24/outline'

interface Category {
  id: number
  name: string
  slug: string
  color: string
  description?: string
  blogCount?: number
}

export function BlogCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`)
        if (response.ok) {
          const data = await response.json()
          setCategories(Array.isArray(data) ? data : [])
        } else {
          setCategories([])
        }
      } catch (error) {
        console.error('Failed to fetch categories:', error)
        setCategories([])
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (loading) {
    return (
      <motion.div 
        className="group relative"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Holographic loading ring */}
        <motion.div 
          className="absolute -inset-3 rounded-2xl border border-cyan-400/30"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.02, 1]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
        />
        
        <div className="relative bg-black/60 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-6 overflow-hidden">
          {/* Scan lines */}
          <motion.div 
            className="absolute inset-0 opacity-20"
            animate={{
              backgroundPosition: ['0px 0px', '0px 100px']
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
                rgba(6, 182, 212, 0.1) 3px,
                rgba(6, 182, 212, 0.1) 6px
              )`
            }}
          />

          <div className="relative z-10">
            <h3 className="text-lg font-bold text-cyan-300 mb-6 flex items-center font-mono">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <FolderIcon className="h-5 w-5 mr-2" />
              </motion.div>
              CATEGORIES
            </h3>
            <div className="space-y-3">
              {[...Array(5)].map((_, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center space-x-3"
                  animate={{
                    opacity: [0.4, 0.8, 0.4]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2
                  }}
                >
                  <div className="w-3 h-3 bg-cyan-400/60 rounded-full" />
                  <div className="h-4 bg-gray-700/60 rounded flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div 
      className="group relative"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Holographic outer ring */}
      <motion.div 
        className="absolute -inset-3 rounded-2xl border border-cyan-400/30 opacity-0 group-hover:opacity-100"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.01, 1]
        }}
        transition={{ 
          rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
      />

      <div className="relative bg-black/60 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-6 overflow-hidden group-hover:border-cyan-400/60 transition-all duration-500">
        
        {/* Scan lines effect */}
        <motion.div 
          className="absolute inset-0 opacity-15"
          animate={{
            backgroundPosition: ['0px 0px', '0px 120px']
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
              transparent 3px,
              rgba(6, 182, 212, 0.08) 3px,
              rgba(6, 182, 212, 0.08) 6px
            )`
          }}
        />

        {/* Corner HUD elements */}
        <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10">
          {/* Header */}
          <motion.h3 
            className="text-xl font-bold text-cyan-300 mb-6 flex items-center font-mono tracking-wider"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <ShieldCheckIcon className="h-6 w-6 mr-3" />
            </motion.div>
            SECURITY CATEGORIES
          </motion.h3>

          <div className="space-y-3">
            {/* All Articles Link */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link
                href="/blogs"
                className="group/item block p-4 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <motion.div
                      className="w-3 h-3 bg-cyan-400 rounded-full mr-3"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.7, 1, 0.7]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <span className="text-cyan-200 font-mono font-semibold group-hover/item:text-cyan-100 transition-colors">
                      ALL ARTICLES
                    </span>
                  </div>
                  <motion.span 
                    className="text-xs text-cyan-400/70 font-mono tracking-wider group-hover/item:text-cyan-300/90 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    VIEW ALL →
                  </motion.span>
                </div>
              </Link>
            </motion.div>
            
            {/* Category Links */}
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              >
                <Link
                  href={`/blogs/category/${category.slug}`}
                  className="group/item block p-4 rounded-xl bg-black/30 hover:bg-black/50 border border-gray-700/50 hover:border-cyan-500/40 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <motion.div
                        className="w-3 h-3 rounded-full mr-3 border-2"
                        style={{ 
                          backgroundColor: `${category.color}40`,
                          borderColor: category.color
                        }}
                        whileHover={{ scale: 1.2 }}
                        transition={{ duration: 0.2 }}
                      />
                      <span className="text-gray-200 font-mono font-medium group-hover/item:text-white transition-colors">
                        {category.name}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {category.blogCount && (
                        <span 
                          className="text-xs font-mono px-2 py-1 rounded-lg border"
                          style={{ 
                            color: category.color,
                            borderColor: `${category.color}40`,
                            backgroundColor: `${category.color}10`
                          }}
                        >
                          {category.blogCount}
                        </span>
                      )}
                      <motion.div
                        className="text-cyan-400/60 group-hover/item:text-cyan-300"
                        whileHover={{ x: 3 }}
                      >
                        <CpuChipIcon className="h-4 w-4" />
                      </motion.div>
                    </div>
                  </div>
                  {category.description && (
                    <motion.p 
                      className="text-sm text-gray-400 mt-2 ml-6 font-mono opacity-80 group-hover/item:opacity-100 transition-opacity"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.8 }}
                      whileHover={{ opacity: 1 }}
                    >
                      {category.description}
                    </motion.p>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Footer Stats */}
          <motion.div 
            className="mt-6 pt-4 border-t border-cyan-500/20"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-gray-400">
                TOTAL CATEGORIES: {categories.length + 1}
              </span>
              <motion.div 
                className="flex items-center space-x-1 text-cyan-400/70"
                animate={{
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-1 h-1 bg-cyan-400 rounded-full" />
                <span>SECURE</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}