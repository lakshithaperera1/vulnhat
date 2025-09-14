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
  TagIcon,
  AcademicCapIcon,
  ClockIcon,
  UsersIcon,
  CurrencyDollarIcon,
  CheckBadgeIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline'

async function fetchWorkshops() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
    const response = await fetch(`${apiUrl}/workshops`, {
      cache: 'no-store',
      next: { revalidate: 0 } // Always get fresh data
    })
    
    if (!response.ok) {
      console.error('Failed to fetch workshops:', response.status, response.statusText)
      throw new Error(`HTTP ${response.status}: Failed to fetch workshops`)
    }
    
    const workshops = await response.json()
    console.log('Fetched workshops:', workshops) // Debug log
    return Array.isArray(workshops) ? workshops : []
  } catch (error) {
    console.error('Error fetching workshops:', error)
    return []
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function getLevelColor(level: string) {
  switch (level) {
    case 'beginner': return 'bg-green-500/20 text-green-300 border border-green-500/40'
    case 'intermediate': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/40'
    case 'advanced': return 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
    case 'expert': return 'bg-red-500/20 text-red-300 border border-red-500/40'
    default: return 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
  }
}

function getTypeColor(type: string) {
  switch (type) {
    case 'online': return 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
    case 'in-person': return 'bg-green-500/20 text-green-300 border border-green-500/40'
    case 'hybrid': return 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
    default: return 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
  }
}

function WorkshopModal({ workshop, isOpen, onClose }: { workshop: any; isOpen: boolean; onClose: () => void }) {
  if (!isOpen || !workshop) return null

  const safeWhatYouLearn = Array.isArray(workshop.whatYouLearn) ? workshop.whatYouLearn : []
  const safePrerequisites = Array.isArray(workshop.prerequisites) ? workshop.prerequisites : []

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
          <div className="relative bg-black/90 backdrop-blur-3xl border border-purple-500/40 rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/10">
            
            {/* Outer holographic rings */}
            <motion.div 
              className="absolute -inset-2 rounded-3xl border-2 border-purple-400/30"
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
              className="absolute -inset-1 rounded-3xl border border-pink-400/20"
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
                  rgba(168, 85, 247, 0.08) 3px,
                  rgba(168, 85, 247, 0.08) 6px
                )`
              }}
            />

            {/* HUD Corner Elements */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-purple-400/60" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-purple-400/60" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-purple-400/60" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-purple-400/60" />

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
              <div className="flex-shrink-0 p-8 border-b border-purple-500/20">
                <div className="flex items-center space-x-3 text-xs text-gray-400 mb-4 font-mono">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                    <span className="text-purple-400 font-bold">TRAINING SESSION</span>
                  </div>
                  <div className="w-1 h-1 bg-purple-400 rounded-full" />
                  <time className="text-purple-300">
                    {formatDate(workshop.startDate)}
                  </time>
                  <div className="w-1 h-1 bg-purple-400 rounded-full" />
                  <span className={`px-2 py-1 rounded text-xs font-bold ${getLevelColor(workshop.level)}`}>
                    {workshop.level?.toUpperCase() || 'BEGINNER'}
                  </span>
                  <div className="w-1 h-1 bg-purple-400 rounded-full" />
                  <span className={`px-2 py-1 rounded text-xs font-bold ${getTypeColor(workshop.type)}`}>
                    {workshop.type?.toUpperCase() || 'ONLINE'}
                  </span>
                </div>

                <motion.h1 
                  className="text-3xl lg:text-5xl font-black bg-gradient-to-r from-white via-purple-200 to-pink-300 bg-clip-text text-transparent mb-4 font-mono leading-tight"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {workshop.title}
                </motion.h1>

                {/* Workshop Stats & Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    {workshop.duration && (
                      <div className="flex items-center space-x-2 text-sm bg-cyan-500/20 px-3 py-2 rounded-xl border border-cyan-500/40">
                        <ClockIcon className="h-4 w-4 text-cyan-300" />
                        <span className="text-cyan-300 font-mono">{Math.floor(workshop.duration / 60)}h {workshop.duration % 60}m</span>
                      </div>
                    )}
                    {workshop.price > 0 ? (
                      <div className="flex items-center space-x-2 text-sm font-bold font-mono bg-green-500/20 px-3 py-2 rounded-xl border border-green-500/40">
                        <CurrencyDollarIcon className="h-4 w-4 text-green-300" />
                        <span className="text-green-300">${workshop.price}</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2 text-sm font-bold font-mono bg-green-500/20 px-3 py-2 rounded-xl border border-green-500/40">
                        <CheckBadgeIcon className="h-4 w-4 text-green-300" />
                        <span className="text-green-300">FREE</span>
                      </div>
                    )}
                    {workshop.maxParticipants > 0 && (
                      <div className="flex items-center space-x-2 text-sm bg-purple-500/20 px-3 py-2 rounded-xl border border-purple-500/40">
                        <UsersIcon className="h-4 w-4 text-purple-300" />
                        <span className="text-purple-300 font-mono">{workshop.currentParticipants || 0}/{workshop.maxParticipants}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-3">
                    <motion.button
                      className="flex items-center space-x-2 px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/50 rounded-xl transition-all duration-300 font-mono"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <HeartIcon className="h-4 w-4 text-purple-400" />
                      <span className="text-purple-400 text-sm font-bold">LIKE</span>
                    </motion.button>
                    
                    <motion.button
                      className="flex items-center space-x-2 px-4 py-2 bg-pink-500/20 hover:bg-pink-500/30 border border-pink-400/50 rounded-xl transition-all duration-300 font-mono"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <BookmarkIcon className="h-4 w-4 text-pink-400" />
                      <span className="text-pink-400 text-sm font-bold">BOOKMARK</span>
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
                scrollbarColor: 'rgba(168, 85, 247, 0.5) rgba(0, 0, 0, 0.2)'
              }}>
                {workshop.featuredImage && (
                  <motion.div 
                    className="relative aspect-video mb-8 rounded-2xl overflow-hidden border border-purple-500/30"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Image
                      src={workshop.featuredImage}
                      alt={workshop.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 90vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </motion.div>
                )}

                <motion.div 
                  className="prose prose-invert prose-purple max-w-none"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="text-gray-200 leading-relaxed text-lg space-y-6">
                    {workshop.description ? (
                      <div className="text-gray-300 leading-relaxed">
                        {workshop.description}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-gray-400 mb-4">
                          <AcademicCapIcon className="mx-auto h-12 w-12" />
                        </div>
                        <p className="text-gray-400 font-mono text-sm">
                          Workshop details being prepared
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Workshop Details Grid */}
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-8 border-t border-purple-500/20"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {/* Session Info */}
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-purple-300 mb-4 font-mono flex items-center">
                      <CalendarIcon className="h-5 w-5 mr-2" />
                      SESSION DETAILS
                    </h3>
                    <div className="space-y-3 text-sm font-mono">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Start Date:</span>
                        <span className="text-purple-300">{formatDate(workshop.startDate)}</span>
                      </div>
                      {workshop.endDate && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">End Date:</span>
                          <span className="text-purple-300">{formatDate(workshop.endDate)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-400">Instructor:</span>
                        <span className="text-purple-300">{workshop.instructor || 'VulnHat Team'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Format:</span>
                        <span className={`px-2 py-1 rounded text-xs font-bold ${getTypeColor(workshop.type)}`}>
                          {workshop.type?.toUpperCase() || 'ONLINE'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Training Info */}
                  <div className="bg-pink-500/10 border border-pink-500/30 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-pink-300 mb-4 font-mono flex items-center">
                      <AcademicCapIcon className="h-5 w-5 mr-2" />
                      TRAINING INFO
                    </h3>
                    <div className="space-y-3 text-sm font-mono">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Level:</span>
                        <span className={`px-2 py-1 rounded text-xs font-bold ${getLevelColor(workshop.level)}`}>
                          {workshop.level?.toUpperCase() || 'BEGINNER'}
                        </span>
                      </div>
                      {workshop.duration && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">Duration:</span>
                          <span className="text-cyan-300">{Math.floor(workshop.duration / 60)}h {workshop.duration % 60}m</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-400">Price:</span>
                        <span className={workshop.price > 0 ? "text-green-300 font-bold" : "text-green-300 font-bold"}>
                          {workshop.price > 0 ? `$${workshop.price}` : 'FREE'}
                        </span>
                      </div>
                      {workshop.certificate && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">Certificate:</span>
                          <span className="text-green-300 font-bold">INCLUDED</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Learning Outcomes */}
                {safeWhatYouLearn.length > 0 && (
                  <motion.div 
                    className="mt-8 pt-8 border-t border-purple-500/20"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <div className="flex items-center space-x-2 text-purple-300 font-mono font-bold text-sm mb-4">
                      <LightBulbIcon className="h-4 w-4" />
                      <span>WHAT YOU'LL LEARN:</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {safeWhatYouLearn.map((item: string, index: number) => (
                        <div key={index} className="flex items-start space-x-3 bg-purple-500/5 p-3 rounded-lg border border-purple-500/20">
                          <CheckBadgeIcon className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300 font-mono text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Prerequisites */}
                {safePrerequisites.length > 0 && (
                  <motion.div 
                    className="mt-8 pt-8 border-t border-purple-500/20"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <h3 className="text-xl font-bold text-purple-300 mb-4 font-mono flex items-center">
                      <UserIcon className="h-5 w-5 mr-2" />
                      PREREQUISITES
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {safePrerequisites.map((prereq: string, index: number) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-2 rounded-xl text-sm font-mono font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/20 transition-all duration-300 cursor-pointer"
                        >
                          {prereq}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Registration Button */}
                {workshop.registrationLink && (
                  <motion.div 
                    className="mt-8 pt-8 border-t border-purple-500/20 text-center"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <motion.a
                      href={workshop.registrationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-black font-mono font-bold rounded-xl hover:from-purple-400 hover:to-pink-400 transition-all duration-300 shadow-lg shadow-purple-500/25 text-lg"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <AcademicCapIcon className="h-6 w-6 mr-3" />
                      {workshop.price > 0 ? `ENROLL NOW - $${workshop.price} →` : 'ENROLL FREE →'}
                    </motion.a>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Scanning line animation */}
            <motion.div 
              className="absolute left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent"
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

function WorkshopCard({ workshop, onViewDetails }: { workshop: any; onViewDetails: (workshop: any) => void }) {
  const safeWhatYouLearn = Array.isArray(workshop.whatYouLearn) ? workshop.whatYouLearn : []
  const safePrerequisites = Array.isArray(workshop.prerequisites) ? workshop.prerequisites : []

  return (
    <div className="group relative bg-black/60 backdrop-blur-2xl border border-purple-500/30 rounded-2xl overflow-hidden hover:border-purple-400/60 transition-all duration-500">
      {/* Holographic outer ring */}
      <div className="absolute -inset-1 rounded-2xl border border-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Scan lines effect */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            background: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 3px,
              rgba(168, 85, 247, 0.1) 3px,
              rgba(168, 85, 247, 0.1) 6px
            )`
          }}
        />
      </div>

      {/* Corner HUD elements */}
      <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-purple-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-purple-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-purple-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-purple-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        {workshop.featuredImage && (
          <div className="aspect-video relative overflow-hidden">
            <Image
              src={workshop.featuredImage}
              alt={workshop.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 flex space-x-2">
              <span className={`inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold font-mono tracking-wider ${getTypeColor(workshop.type)}`}>
                {workshop.type?.toUpperCase() || 'ONLINE'}
              </span>
              <span className={`inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold font-mono tracking-wider ${getLevelColor(workshop.level)}`}>
                {workshop.level?.toUpperCase() || 'BEGINNER'}
              </span>
            </div>
            {workshop.price > 0 && (
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold font-mono bg-green-500/20 text-green-300 border border-green-500/40">
                  ${workshop.price}
                </span>
              </div>
            )}
          </div>
        )}

        <div className="p-8">
          {/* Meta Information */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3 text-sm text-gray-400 font-mono">
              <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-purple-300">{formatDate(workshop.startDate)}</span>
            </div>
            {workshop.duration && (
              <div className="flex items-center space-x-2 text-sm font-bold font-mono bg-cyan-500/20 px-3 py-1 rounded-xl border border-cyan-500/40">
                <svg className="w-4 h-4 text-cyan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-cyan-300">{Math.floor(workshop.duration / 60)}h {workshop.duration % 60}m</span>
              </div>
            )}
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-white mb-3 line-clamp-2 font-mono group-hover:text-purple-300 transition-colors duration-300">
            {workshop.title}
          </h3>

          {/* Description */}
          <p className="text-gray-300 mb-6 line-clamp-3 leading-relaxed">
            {workshop.description || 'Advanced cybersecurity training session...'}
          </p>

          {/* Participants & Instructor */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-6 flex-wrap gap-2">
              {workshop.maxParticipants > 0 && (
                <div className="flex items-center space-x-2 text-sm text-gray-400 font-mono bg-black/30 px-3 py-1 rounded-lg">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="text-purple-300 font-semibold">{workshop.currentParticipants || 0}/{workshop.maxParticipants} SPOTS</span>
                </div>
              )}
              <div className="flex items-center space-x-2 text-sm text-gray-400 font-mono bg-black/30 px-3 py-1 rounded-lg">
                <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-purple-300 font-semibold">{workshop.instructor || 'VulnHat Team'}</span>
              </div>
            </div>
          </div>

          {/* Learning Outcomes */}
          {safeWhatYouLearn.length > 0 && (
            <div className="mb-6">
              <h4 className="font-bold text-purple-300 mb-3 font-mono tracking-wider">TRAINING MODULES:</h4>
              <ul className="text-sm text-gray-300 space-y-2">
                {safeWhatYouLearn.slice(0, 3).map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start">
                    <svg className="h-4 w-4 text-green-400 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-mono">{item}</span>
                  </li>
                ))}
                {safeWhatYouLearn.length > 3 && (
                  <li className="text-gray-400 text-xs font-mono ml-7">
                    +{safeWhatYouLearn.length - 3} MORE MODULES
                  </li>
                )}
              </ul>
            </div>
          )}

          {/* Prerequisites */}
          {safePrerequisites.length > 0 && (
            <div className="mb-6">
              <h4 className="font-bold text-purple-300 mb-3 font-mono tracking-wider">REQUIREMENTS:</h4>
              <div className="flex flex-wrap gap-2">
                {safePrerequisites.slice(0, 2).map((prereq: string, index: number) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-mono font-bold bg-yellow-500/20 text-yellow-300 border border-yellow-500/40"
                  >
                    {prereq}
                  </span>
                ))}
                {safePrerequisites.length > 2 && (
                  <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-mono font-bold bg-gray-500/20 text-gray-300 border border-gray-500/40">
                    +{safePrerequisites.length - 2} MORE
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3 mb-4">
            <button
              onClick={() => onViewDetails(workshop)}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-black font-mono font-bold text-center py-3 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40 transform hover:scale-105"
            >
              VIEW DETAILS →
            </button>
            {workshop.registrationLink && (
              <a
                href={workshop.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border-2 border-purple-500 text-purple-300 hover:bg-purple-500/10 font-mono font-bold text-center py-3 px-6 rounded-xl hover:border-purple-400 hover:text-purple-200 transition-all duration-300 transform hover:scale-105"
              >
                {workshop.price > 0 ? `REGISTER - $${workshop.price} ↗` : 'REGISTER FREE ↗'}
              </a>
            )}
          </div>

          {/* Certificate Badge */}
          {workshop.certificate && (
            <div className="flex items-center justify-center text-sm bg-green-500/20 text-green-300 border border-green-500/40 rounded-xl p-3 font-mono font-bold">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              CERTIFICATE INCLUDED
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function WorkshopsPage() {
  const [workshops, setWorkshops] = useState<any[]>([])
  const [selectedWorkshop, setSelectedWorkshop] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Fetch workshops on component mount
  useEffect(() => {
    fetchWorkshops().then(setWorkshops)
  }, [])

  const handleViewDetails = (workshop: any) => {
    setSelectedWorkshop(workshop)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedWorkshop(null)
  }

  return (
    <main className="min-h-screen bg-gray-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(168,85,247,0.12)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_70%,rgba(59,130,246,0.10)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_10%,rgba(236,72,153,0.08)_0%,transparent_70%)]" />
      </div>

      {/* Animated Tech Grid Background */}
      <div className="absolute inset-0 opacity-8">
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: `linear-gradient(rgba(168,85,247,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} 
        />
      </div>



      {/* Enhanced Workshop Hero Section */}
      <div className="relative z-10 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Content */}
          <div className="text-center mb-16 relative">
            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div
                  key={`hero-particle-${i}`}
                  className="absolute w-2 h-2 bg-purple-400/30 rounded-full animate-bounce"
                  style={{
                    left: `${10 + i * 12}%`,
                    top: `${15 + (i % 4) * 20}%`,
                    animationDelay: `${i * 0.8}s`,
                    animationDuration: '6s'
                  }}
                />
              ))}
            </div>

            {/* Main Badge */}
            <div className="inline-flex items-center rounded-full bg-purple-500/20 px-6 py-3 text-sm font-semibold text-purple-300 backdrop-blur-sm mb-8 border-2 border-purple-500/40 shadow-xl shadow-purple-500/20 relative">
              <svg className="w-5 h-5 mr-3 animate-pulse text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <span className="font-mono tracking-wider">Learn • Practice • Master</span>
              <div className="absolute -right-1 -top-1 w-3 h-3 bg-purple-400 rounded-full animate-ping" />
            </div>
            
            {/* Main Title */}
            <h1 className="text-5xl lg:text-8xl font-black mb-8 leading-none">
              <span className="block text-white font-mono">Cybersecurity</span>
              <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent font-mono">
                Workshops
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
              Learn from industry experts through hands-on workshops covering various 
              cybersecurity domains. From beginner-friendly sessions to advanced technical 
              deep-dives.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <button className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-black font-mono font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40 transform hover:scale-105">
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Browse Workshops
                </span>
              </button>
              
              <button className="group border-2 border-purple-500 text-purple-300 hover:bg-purple-500/10 font-mono font-bold px-8 py-4 rounded-xl hover:border-purple-400 hover:text-purple-200 transition-all duration-300 transform hover:scale-105">
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  View Schedule
                </span>
              </button>
            </div>

          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {workshops.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16 relative">
            <div className="max-w-md mx-auto">
              <div className="relative bg-black/60 backdrop-blur-2xl border border-purple-500/30 rounded-2xl p-12">
                {/* Holographic ring */}
                <div className="absolute -inset-3 rounded-2xl border border-purple-400/30 animate-spin" style={{ animationDuration: '20s' }} />
                
                {/* Scan lines */}
                <div className="absolute inset-0 opacity-20" style={{
                  background: `repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 3px,
                    rgba(168, 85, 247, 0.1) 3px,
                    rgba(168, 85, 247, 0.1) 6px
                  )`
                }} />

                <div className="relative z-10">
                  <div className="text-purple-400 mb-6">
                    <svg className="mx-auto h-16 w-16 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-purple-300 mb-4 font-mono">
                    NO TRAINING SESSIONS
                  </h3>
                  <p className="text-gray-300 mb-6 font-mono text-sm">
                    Elite cybersecurity workshops are being prepared. Master advanced techniques when they become available!
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-black font-mono font-bold rounded-xl hover:from-purple-400 hover:to-pink-400 transition-all duration-300 shadow-lg shadow-purple-500/25"
                  >
                    RETURN TO HQ →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Workshops Grid */
          <>
            <div className="mb-12 relative">
              <div className="relative bg-black/40 backdrop-blur-2xl border border-purple-500/30 rounded-2xl p-6">
                {/* Corner HUD elements */}
                <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-purple-400/60" />
                <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-purple-400/60" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-purple-400/60" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-purple-400/60" />

                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold text-purple-300 font-mono tracking-wider">
                      TRAINING PROGRAMS
                    </h2>
                    <p className="text-gray-400 font-mono text-sm mt-1">
                      {workshops.length} SESSION{workshops.length !== 1 ? 'S' : ''} AVAILABLE • SKILL LEVEL: ALL TIERS
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                    <span className="text-purple-400 font-mono text-xs font-bold tracking-wider">
                      ACADEMY LIVE
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {workshops.map((workshop: any, index: number) => (
                <div
                  key={workshop.id}
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`
                  }}
                >
                  <WorkshopCard workshop={workshop} onViewDetails={handleViewDetails} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Workshop Modal */}
      <WorkshopModal 
        workshop={selectedWorkshop} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
      />
    </main>
  )
}