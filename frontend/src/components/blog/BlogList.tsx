'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  CalendarDaysIcon, 
  UserIcon, 
  EyeIcon,
  ClockIcon,
  TagIcon 
} from '@heroicons/react/24/outline'
// import { formatDistanceToNow } from 'date-fns'

// Simple date formatting function
const formatDistanceToNow = (date: Date) => {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  
  if (diffInSeconds < 60) return 'just now'
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`
  if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)} months ago`
  return `${Math.floor(diffInSeconds / 31536000)} years ago`
}

interface Blog {
  id: number
  title: string
  slug: string
  excerpt: string
  featuredImage?: string
  publishedAt: string
  views: number
  readTime: number
  author: {
    id: number
    username: string
  }
  category?: {
    name: string
    slug: string
    color: string
  }
  tags: Array<{
    name: string
    slug: string
    color: string
  }>
}

export function BlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs?published=true`)
        if (!response.ok) {
          if (response.status === 404) {
            setBlogs([])
            return
          }
          throw new Error('Failed to fetch blogs')
        }
        const data = await response.json()
        setBlogs(Array.isArray(data) ? data : [])
      } catch (err) {
        console.error('Error fetching blogs:', err)
        setBlogs([])
        setError(err instanceof Error ? err.message : 'Failed to load blogs')
      } finally {
        setLoading(false)
      }
    }

    fetchBlogs()
  }, [])

  if (loading) {
    return (
      <div className="space-y-8">
        {[...Array(6)].map((_, index) => (
          <motion.div 
            key={index} 
            className="group relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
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
            
            <div className="relative bg-black/60 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-8 overflow-hidden">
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

              <div className="relative z-10 flex flex-col md:flex-row gap-6">
                <div className="md:w-48 md:h-32 bg-gray-800/60 rounded-xl relative overflow-hidden">
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 via-transparent to-cyan-600/20"
                    animate={{
                      x: ['-100%', '100%']
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
                <div className="flex-1 space-y-4">
                  {[0.8, 1, 0.9, 0.6].map((width, i) => (
                    <motion.div 
                      key={i}
                      className="bg-gray-700/60 rounded-lg"
                      style={{ 
                        height: i === 0 ? '24px' : '16px',
                        width: `${width * 100}%`
                      }}
                      animate={{
                        opacity: [0.4, 0.8, 0.4]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.2
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <motion.div 
        className="text-center py-12 relative"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative bg-black/60 backdrop-blur-2xl border border-red-500/30 rounded-2xl p-12 max-w-md mx-auto">
          {/* Holographic error ring */}
          <motion.div 
            className="absolute -inset-3 rounded-2xl border border-red-400/30"
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.02, 1]
            }}
            transition={{ 
              rotate: { duration: 15, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          />
          
          {/* Error scan lines */}
          <motion.div 
            className="absolute inset-0 opacity-20"
            animate={{
              backgroundPosition: ['0px 0px', '0px 80px']
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              background: `repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(239, 68, 68, 0.1) 2px,
                rgba(239, 68, 68, 0.1) 4px
              )`
            }}
          />

          <div className="relative z-10">
            <motion.div 
              className="text-red-400 mb-6"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </motion.div>
            <h3 className="text-xl font-bold text-red-300 mb-4 font-mono">
              SYSTEM ERROR
            </h3>
            <p className="text-gray-300 font-mono text-sm">{error}</p>
          </div>
        </div>
      </motion.div>
    )
  }

  if (blogs.length === 0) {
    return (
      <motion.div 
        className="text-center py-12 relative"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative bg-black/60 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-12 max-w-md mx-auto">
          {/* Holographic ring */}
          <motion.div 
            className="absolute -inset-3 rounded-2xl border border-cyan-400/30"
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.02, 1]
            }}
            transition={{ 
              rotate: { duration: 25, repeat: Infinity, ease: "linear" },
              scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
          />
          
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
            <motion.div 
              className="text-cyan-400 mb-6"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </motion.div>
            <h3 className="text-xl font-bold text-cyan-300 mb-4 font-mono">
              NO DATA FOUND
            </h3>
            <p className="text-gray-300 font-mono text-sm">
              Security blogs will appear here once published through the admin panel.
            </p>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="space-y-8">
      {blogs.map((blog, index) => (
        <motion.article
          key={blog.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className="group relative"
        >
          {/* Holographic outer ring */}
          <motion.div 
            className="absolute -inset-3 rounded-2xl border border-cyan-400/30 opacity-0 group-hover:opacity-100"
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.01, 1]
            }}
            transition={{ 
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
          />

          <div className="relative bg-black/60 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl overflow-hidden group-hover:border-cyan-400/60 transition-all duration-500">
            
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

            <div className="relative z-10 flex flex-col md:flex-row">
              {/* Featured Image */}
              {blog.featuredImage && (
                <div className="md:w-48 md:h-40 relative overflow-hidden">
                  <Image
                    src={blog.featuredImage}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              )}

              {/* Content */}
              <div className="flex-1 p-8">
                {/* Category & Meta Info */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {blog.category && (
                    <motion.span
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white font-mono tracking-wider"
                      style={{ backgroundColor: blog.category.color }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {blog.category.name}
                    </motion.span>
                  )}
                  
                  <div className="flex items-center text-xs text-gray-400 gap-6 font-mono">
                    <motion.div 
                      className="flex items-center gap-1"
                      whileHover={{ scale: 1.05, color: '#06b6d4' }}
                    >
                      <CalendarDaysIcon className="h-4 w-4" />
                      {formatDistanceToNow(new Date(blog.publishedAt))}
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-1"
                      whileHover={{ scale: 1.05, color: '#06b6d4' }}
                    >
                      <EyeIcon className="h-4 w-4" />
                      {blog.views}
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-1"
                      whileHover={{ scale: 1.05, color: '#06b6d4' }}
                    >
                      <ClockIcon className="h-4 w-4" />
                      {blog.readTime || 5} min
                    </motion.div>
                  </div>
                </div>

                {/* Title */}
                <Link href={`/blogs/${blog.slug}`}>
                  <motion.h2 
                    className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors duration-300 line-clamp-2 font-mono"
                    whileHover={{ x: 5 }}
                  >
                    {blog.title}
                  </motion.h2>
                </Link>

                {/* Excerpt */}
                <p className="text-gray-300 mb-6 line-clamp-3 leading-relaxed">
                  {blog.excerpt}
                </p>

                {/* Author & Tags */}
                <div className="flex items-center justify-between">
                  <motion.div 
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                      <UserIcon className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <span className="text-sm text-cyan-300 font-mono font-semibold">
                        {blog.author.username}
                      </span>
                      <div className="text-xs text-gray-400 font-mono">
                        Security Researcher
                      </div>
                    </div>
                  </motion.div>

                  {blog.tags.length > 0 && (
                    <div className="flex items-center gap-3">
                      <TagIcon className="h-4 w-4 text-gray-400" />
                      <div className="flex gap-2">
                        {blog.tags.slice(0, 2).map((tag) => (
                          <motion.span
                            key={tag.slug}
                            className="inline-flex items-center px-2 py-1 rounded-lg text-xs font-mono font-bold border"
                            style={{ 
                              backgroundColor: `${tag.color}15`,
                              color: tag.color,
                              borderColor: `${tag.color}40`
                            }}
                            whileHover={{ 
                              scale: 1.05,
                              backgroundColor: `${tag.color}25`
                            }}
                          >
                            {tag.name}
                          </motion.span>
                        ))}
                        {blog.tags.length > 2 && (
                          <span className="text-xs text-gray-400 font-mono flex items-center px-2">
                            +{blog.tags.length - 2}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Read More Button */}
                <Link href={`/blogs/${blog.slug}`}>
                  <motion.div 
                    className="mt-6 inline-flex items-center text-sm font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    READ ARTICLE →
                  </motion.div>
                </Link>
              </div>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  )
}