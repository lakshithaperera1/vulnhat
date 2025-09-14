'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  XMarkIcon, 
  ShareIcon, 
  HeartIcon, 
  BookmarkIcon,
  EyeIcon,
  CalendarIcon,
  UserIcon,
  TagIcon
} from '@heroicons/react/24/outline'

async function fetchBlogs() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
    const response = await fetch(`${apiUrl}/blogs`, {
      cache: 'no-store' // Always fetch fresh data
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch blogs')
    }
    
    const blogs = await response.json()
    return Array.isArray(blogs) ? blogs : []
  } catch (error) {
    console.error('Error fetching blogs:', error)
    return []
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function BlogModal({ post, isOpen, onClose }: { post: any; isOpen: boolean; onClose: () => void }) {
  if (!isOpen || !post) return null

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 100 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative w-full max-w-6xl max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Holographic Container */}
          <div className="relative bg-black/90 backdrop-blur-3xl border border-cyan-500/40 rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10">
            
            {/* Outer holographic rings */}
            <motion.div 
              className="absolute -inset-2 rounded-3xl border-2 border-cyan-400/30"
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
            />
            
            <motion.div 
              className="absolute -inset-1 rounded-3xl border border-blue-400/20"
              animate={{ 
                rotate: [360, 0],
                scale: [1.01, 0.99, 1.01]
              }}
              transition={{ 
                rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }}
            />

            {/* Scan lines effect */}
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

            {/* HUD Corner Elements */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-400/60" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400/60" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-400/60" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-400/60" />

            {/* Close Button */}
            <motion.button
              onClick={onClose}
              className="absolute top-6 right-6 z-50 w-12 h-12 bg-red-500/20 hover:bg-red-500/40 border border-red-400/50 hover:border-red-400/80 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <XMarkIcon className="h-6 w-6 text-red-400" />
            </motion.button>

            {/* Content Container */}
            <div className="relative z-10 flex flex-col h-full max-h-[90vh]">
              
              {/* Header */}
              <div className="flex-shrink-0 p-8 border-b border-cyan-500/20">
                <div className="flex items-center space-x-3 text-xs text-gray-400 mb-4 font-mono">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 font-bold">CLASSIFIED DOCUMENT</span>
                  </div>
                  <div className="w-1 h-1 bg-cyan-400 rounded-full" />
                  <time className="text-cyan-400">
                    {formatDate(post.publishedAt || post.createdAt)}
                  </time>
                  <div className="w-1 h-1 bg-cyan-400 rounded-full" />
                  <span className="flex items-center space-x-1">
                    <EyeIcon className="h-3 w-3" />
                    <span>{post.views || 0}</span>
                  </span>
                </div>

                <motion.h1 
                  className="text-3xl lg:text-5xl font-black bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent mb-4 font-mono leading-tight"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {post.title}
                </motion.h1>

                {/* Author & Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {post.author && (
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-lg font-bold text-white">
                          {(post.author.username || post.author.name || 'U')[0].toUpperCase()}
                        </div>
                        <div>
                          <div className="text-lg font-bold text-cyan-300 font-mono">
                            {post.author.username || post.author.name || 'Unknown'}
                          </div>
                          <div className="text-sm text-gray-400 font-mono">Security Researcher</div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-3">
                    <motion.button
                      className="flex items-center space-x-2 px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 rounded-xl transition-all duration-300 font-mono"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <HeartIcon className="h-4 w-4 text-cyan-400" />
                      <span className="text-cyan-400 text-sm font-bold">LIKE</span>
                    </motion.button>
                    
                    <motion.button
                      className="flex items-center space-x-2 px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/50 rounded-xl transition-all duration-300 font-mono"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <BookmarkIcon className="h-4 w-4 text-purple-400" />
                      <span className="text-purple-400 text-sm font-bold">SAVE</span>
                    </motion.button>
                    
                    <motion.button
                      className="flex items-center space-x-2 px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-400/50 rounded-xl transition-all duration-300 font-mono"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ShareIcon className="h-4 w-4 text-green-400" />
                      <span className="text-green-400 text-sm font-bold">SHARE</span>
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-8" style={{
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgba(6, 182, 212, 0.5) rgba(0, 0, 0, 0.2)'
              }}>
                {post.featuredImage && (
                  <motion.div 
                    className="relative aspect-video mb-8 rounded-2xl overflow-hidden border border-cyan-500/30"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Image
                      src={post.featuredImage}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 90vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </motion.div>
                )}

                <motion.div 
                  className="prose prose-invert prose-cyan max-w-none"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="text-gray-200 leading-relaxed text-lg space-y-6">
                    {post.content ? (
                      <div dangerouslySetInnerHTML={{ __html: post.content }} />
                    ) : post.excerpt ? (
                      <div className="text-gray-300 leading-relaxed">
                        {post.excerpt}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-gray-400 mb-4">
                          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <p className="text-gray-400 font-mono text-sm">
                          Content not available
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <motion.div 
                    className="flex flex-wrap gap-3 mt-8 pt-8 border-t border-cyan-500/20"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="flex items-center space-x-2 text-cyan-300 font-mono font-bold text-sm">
                      <TagIcon className="h-4 w-4" />
                      <span>TAGS:</span>
                    </div>
                    {post.tags.map((tag: any, index: number) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-2 rounded-xl text-sm font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all duration-300 cursor-pointer"
                      >
                        {tag.name || tag}
                      </span>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Scanning line animation */}
            <motion.div 
              className="absolute left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
              animate={{
                top: ['0%', '100%', '0%']
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function BlogCard({ post, onReadMore }: { post: any; onReadMore: (post: any) => void }) {
  return (
    <article className="group relative bg-black/60 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl overflow-hidden hover:border-cyan-400/60 transition-all duration-500">
      {/* Holographic outer ring */}
      <div className="absolute -inset-1 rounded-2xl border border-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Scan lines effect */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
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
      </div>

      {/* Corner HUD elements */}
      <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        {post.featuredImage && (
          <div className="aspect-video relative overflow-hidden">
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        )}
        
        <div className="p-6">
          {/* Meta Information */}
          <div className="flex items-center space-x-3 text-xs text-gray-400 mb-4 font-mono">
            <time dateTime={post.publishedAt || post.createdAt} className="text-cyan-400">
              {formatDate(post.publishedAt || post.createdAt)}
            </time>
            <div className="w-1 h-1 bg-cyan-400 rounded-full" />
            <span>{post.views || 0} views</span>
            {post.category && (
              <>
                <div className="w-1 h-1 bg-cyan-400 rounded-full" />
                <span className="text-cyan-300 font-semibold">{post.category.name || post.category}</span>
              </>
            )}
          </div>

          {/* Title */}
          <h2 className="text-xl font-bold text-white mb-3 line-clamp-2 font-mono group-hover:text-cyan-300 transition-colors duration-300">
            <Link 
              href={`/blogs/${post.slug}`} 
            >
              {post.title}
            </Link>
          </h2>

          {/* Excerpt */}
          <p className="text-gray-300 mb-4 line-clamp-3 leading-relaxed">
            {post.excerpt || (post.content ? post.content.substring(0, 150) + '...' : 'No excerpt available')}
          </p>

          {/* Author & Read More */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {post.author && (
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold text-white">
                    {(post.author.username || post.author.name || 'U')[0].toUpperCase()}
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-cyan-300 font-mono">
                      {post.author.username || post.author.name || 'Unknown'}
                    </span>
                    <div className="text-xs text-gray-400 font-mono">Security Researcher</div>
                  </div>
                </div>
              )}
            </div>
            
            <button
              onClick={() => onReadMore(post)}
              className="text-cyan-400 hover:text-cyan-300 font-mono font-bold text-sm transition-colors duration-300 group-hover:translate-x-1 transform"
            >
              READ →
            </button>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {post.tags.slice(0, 3).map((tag: any, index: number) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-lg text-xs font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 transition-colors duration-300"
                >
                  {tag.name || tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default function BlogsPage() {
  const [posts, setPosts] = useState<any[]>([])
  const [selectedPost, setSelectedPost] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Fetch blogs on component mount
  useEffect(() => {
    fetchBlogs().then(setPosts)
  }, [])

  const handleReadMore = (post: any) => {
    setSelectedPost(post)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedPost(null)
  }

  return (
    <main className="min-h-screen bg-gray-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(59,130,246,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(34,197,94,0.10)_0%,transparent_70%)]" />
      </div>

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: `linear-gradient(rgba(6,182,212,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full bg-cyan-500/10 px-8 py-4 text-sm font-semibold text-cyan-400 backdrop-blur-sm mb-8 border border-cyan-500/20 shadow-lg shadow-cyan-500/10">
            <span className="font-mono tracking-wider">CYBERSECURITY INTELLIGENCE</span>
            <div className="w-2 h-2 bg-cyan-400 rounded-full ml-3 animate-pulse" />
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent mb-8 font-mono tracking-tight leading-tight">
            SECURITY BLOG
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Stay ahead of threats with cutting-edge <span className="text-transparent bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text font-semibold">cybersecurity intelligence</span>, 
            ethical hacking techniques, and digital defense strategies from our security experts.
          </p>
        </div>

        {posts.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16 relative">
            <div className="max-w-md mx-auto">
              <div className="relative bg-black/60 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-12">
                {/* Holographic ring */}
                <div className="absolute -inset-3 rounded-2xl border border-cyan-400/30 animate-spin" style={{ animationDuration: '20s' }} />
                
                {/* Scan lines */}
                <div className="absolute inset-0 opacity-20" style={{
                  background: `repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 3px,
                    rgba(6, 182, 212, 0.1) 3px,
                    rgba(6, 182, 212, 0.1) 6px
                  )`
                }} />

                <div className="relative z-10">
                  <div className="text-cyan-400 mb-6">
                    <svg className="mx-auto h-16 w-16 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-cyan-300 mb-4 font-mono">
                    NO DATA AVAILABLE
                  </h3>
                  <p className="text-gray-300 mb-6 font-mono text-sm">
                    Security intelligence reports are being compiled. Check back soon for the latest threat analysis!
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-mono font-bold rounded-xl hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 shadow-lg shadow-cyan-500/25"
                  >
                    RETURN HOME →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Blog Grid */
          <>
            <div className="mb-12 relative">
              <div className="relative bg-black/40 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-6">
                {/* Corner HUD elements */}
                <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-cyan-400/60" />
                <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-cyan-400/60" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-cyan-400/60" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-cyan-400/60" />

                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold text-cyan-300 font-mono tracking-wider">
                      THREAT INTELLIGENCE FEED
                    </h2>
                    <p className="text-gray-400 font-mono text-sm mt-1">
                      {posts.length} CLASSIFIED REPORT{posts.length !== 1 ? 'S' : ''} • SECURITY LEVEL: HIGH
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 font-mono text-xs font-bold tracking-wider">
                      LIVE FEED
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post: any, index: number) => (
                <div
                  key={post.id}
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`
                  }}
                >
                  <BlogCard post={post} onReadMore={handleReadMore} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Blog Modal */}
      <BlogModal 
        post={selectedPost} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
      />
    </main>
  )
}