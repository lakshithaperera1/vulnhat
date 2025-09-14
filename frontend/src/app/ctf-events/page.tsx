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
  TrophyIcon,
  UsersIcon,
  ClockIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'

async function fetchCTFEvents() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
    const response = await fetch(`${apiUrl}/ctf`, {
      cache: 'no-store',
      next: { revalidate: 0 } // Always get fresh data
    })
    
    if (!response.ok) {
      console.error('Failed to fetch CTF events:', response.status, response.statusText)
      throw new Error(`HTTP ${response.status}: Failed to fetch CTF events`)
    }
    
    const events = await response.json()
    console.log('Fetched CTF events:', events) // Debug log
    return Array.isArray(events) ? events : []
  } catch (error) {
    console.error('Error fetching CTF events:', error)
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

function getStatusColor(status: string) {
  switch (status) {
    case 'upcoming': return 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
    case 'ongoing': return 'bg-green-500/20 text-green-300 border border-green-500/40 animate-pulse'
    case 'completed': return 'bg-gray-500/20 text-gray-300 border border-gray-500/40'
    default: return 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
  }
}

function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case 'beginner': return 'bg-green-500/20 text-green-300 border border-green-500/40'
    case 'intermediate': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/40'
    case 'advanced': return 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
    case 'expert': return 'bg-red-500/20 text-red-300 border border-red-500/40'
    default: return 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
  }
}

function CTFEventModal({ event, isOpen, onClose }: { event: any; isOpen: boolean; onClose: () => void }) {
  if (!isOpen || !event) return null

  const safeCategories = Array.isArray(event.categories) ? event.categories : []
  const safeRules = Array.isArray(event.rules) ? event.rules : []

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
          <div className="relative bg-black/90 backdrop-blur-3xl border border-red-500/40 rounded-3xl overflow-hidden shadow-2xl shadow-red-500/10">
            
            {/* Outer holographic rings */}
            <motion.div 
              className="absolute -inset-2 rounded-3xl border-2 border-red-400/30"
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
              className="absolute -inset-1 rounded-3xl border border-orange-400/20"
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
                  rgba(239, 68, 68, 0.08) 3px,
                  rgba(239, 68, 68, 0.08) 6px
                )`
              }}
            />

            {/* HUD Corner Elements */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-red-400/60" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-red-400/60" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-red-400/60" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-red-400/60" />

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
              <div className="flex-shrink-0 p-8 border-b border-red-500/20">
                <div className="flex items-center space-x-3 text-xs text-gray-400 mb-4 font-mono">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                    <span className="text-red-400 font-bold">CTF MISSION BRIEFING</span>
                  </div>
                  <div className="w-1 h-1 bg-red-400 rounded-full" />
                  <time className="text-red-300">
                    {formatDate(event.startDate)}
                  </time>
                  <div className="w-1 h-1 bg-red-400 rounded-full" />
                  <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(event.status)}`}>
                    {event.status?.toUpperCase()}
                  </span>
                </div>

                <motion.h1 
                  className="text-3xl lg:text-5xl font-black bg-gradient-to-r from-white via-red-200 to-orange-300 bg-clip-text text-transparent mb-4 font-mono leading-tight"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {event.title}
                </motion.h1>

                {/* Event Stats & Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2 text-sm bg-red-500/20 px-3 py-2 rounded-xl border border-red-500/40">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${getDifficultyColor(event.difficulty)}`}>
                        {event.difficulty?.toUpperCase() || 'BEGINNER'}
                      </span>
                    </div>
                    {event.prizePool > 0 && (
                      <div className="flex items-center space-x-2 text-sm font-bold font-mono bg-green-500/20 px-3 py-2 rounded-xl border border-green-500/40">
                        <TrophyIcon className="h-4 w-4 text-green-300" />
                        <span className="text-green-300">${event.prizePool.toLocaleString()}</span>
                      </div>
                    )}
                    {event.maxParticipants > 0 && (
                      <div className="flex items-center space-x-2 text-sm bg-purple-500/20 px-3 py-2 rounded-xl border border-purple-500/40">
                        <UsersIcon className="h-4 w-4 text-purple-300" />
                        <span className="text-purple-300 font-mono">{event.currentParticipants || 0}/{event.maxParticipants}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-3">
                    <motion.button
                      className="flex items-center space-x-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 rounded-xl transition-all duration-300 font-mono"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <HeartIcon className="h-4 w-4 text-red-400" />
                      <span className="text-red-400 text-sm font-bold">LIKE</span>
                    </motion.button>
                    
                    <motion.button
                      className="flex items-center space-x-2 px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/50 rounded-xl transition-all duration-300 font-mono"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <BookmarkIcon className="h-4 w-4 text-purple-400" />
                      <span className="text-purple-400 text-sm font-bold">BOOKMARK</span>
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
                scrollbarColor: 'rgba(239, 68, 68, 0.5) rgba(0, 0, 0, 0.2)'
              }}>
                {event.featuredImage && (
                  <motion.div 
                    className="relative aspect-video mb-8 rounded-2xl overflow-hidden border border-red-500/30"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Image
                      src={event.featuredImage}
                      alt={event.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 90vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </motion.div>
                )}

                <motion.div 
                  className="prose prose-invert prose-red max-w-none"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="text-gray-200 leading-relaxed text-lg space-y-6">
                    {event.description ? (
                      <div className="text-gray-300 leading-relaxed">
                        {event.description}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-gray-400 mb-4">
                          <ShieldCheckIcon className="mx-auto h-12 w-12" />
                        </div>
                        <p className="text-gray-400 font-mono text-sm">
                          Mission details classified
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Event Details Grid */}
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-8 border-t border-red-500/20"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {/* Event Info */}
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-red-300 mb-4 font-mono flex items-center">
                      <CalendarIcon className="h-5 w-5 mr-2" />
                      EVENT SCHEDULE
                    </h3>
                    <div className="space-y-3 text-sm font-mono">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Start Date:</span>
                        <span className="text-red-300">{formatDate(event.startDate)}</span>
                      </div>
                      {event.endDate && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">End Date:</span>
                          <span className="text-red-300">{formatDate(event.endDate)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-400">Organizer:</span>
                        <span className="text-red-300">{event.organizer || 'VulnHat Team'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Competition Details */}
                  <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-orange-300 mb-4 font-mono flex items-center">
                      <TrophyIcon className="h-5 w-5 mr-2" />
                      COMPETITION INFO
                    </h3>
                    <div className="space-y-3 text-sm font-mono">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Difficulty:</span>
                        <span className={`px-2 py-1 rounded text-xs font-bold ${getDifficultyColor(event.difficulty)}`}>
                          {event.difficulty?.toUpperCase() || 'BEGINNER'}
                        </span>
                      </div>
                      {event.prizePool > 0 && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">Prize Pool:</span>
                          <span className="text-green-300 font-bold">${event.prizePool.toLocaleString()}</span>
                        </div>
                      )}
                      {event.maxParticipants > 0 && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">Participants:</span>
                          <span className="text-purple-300">{event.currentParticipants || 0}/{event.maxParticipants}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Categories */}
                {safeCategories.length > 0 && (
                  <motion.div 
                    className="mt-8 pt-8 border-t border-red-500/20"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <div className="flex items-center space-x-2 text-red-300 font-mono font-bold text-sm mb-4">
                      <TagIcon className="h-4 w-4" />
                      <span>CHALLENGE CATEGORIES:</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {safeCategories.map((category: string, index: number) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-2 rounded-xl text-sm font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20 transition-all duration-300 cursor-pointer"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Rules */}
                {safeRules.length > 0 && (
                  <motion.div 
                    className="mt-8 pt-8 border-t border-red-500/20"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <h3 className="text-xl font-bold text-red-300 mb-4 font-mono flex items-center">
                      <ShieldCheckIcon className="h-5 w-5 mr-2" />
                      MISSION RULES
                    </h3>
                    <div className="space-y-3">
                      {safeRules.map((rule: string, index: number) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-300 font-mono text-sm">{rule}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Registration Button */}
                {event.registrationLink && (
                  <motion.div 
                    className="mt-8 pt-8 border-t border-red-500/20 text-center"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <motion.a
                      href={event.registrationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-black font-mono font-bold rounded-xl hover:from-red-400 hover:to-orange-400 transition-all duration-300 shadow-lg shadow-red-500/25 text-lg"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <TrophyIcon className="h-6 w-6 mr-3" />
                      ENTER BATTLEFIELD →
                    </motion.a>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Scanning line animation */}
            <motion.div 
              className="absolute left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-red-400 to-transparent"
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

function CTFEventCard({ event, onViewDetails }: { event: any; onViewDetails: (event: any) => void }) {
  // Safely handle categories array
  const safeCategories = Array.isArray(event.categories) ? event.categories : []
  const safeRules = Array.isArray(event.rules) ? event.rules : []
  
  return (
    <div className="group relative bg-black/60 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl overflow-hidden hover:border-cyan-400/60 transition-all duration-500">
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
        {event.featuredImage && (
          <div className="aspect-video relative overflow-hidden">
            <Image
              src={event.featuredImage}
              alt={event.title || 'CTF Event'}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute top-4 left-4">
              <span className={`inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold font-mono tracking-wider ${getStatusColor(event.status)}`}>
                {event.status?.toUpperCase() || 'UPCOMING'}
              </span>
            </div>
            <div className="absolute top-4 right-4">
              <span className={`inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold font-mono tracking-wider ${getDifficultyColor(event.difficulty)}`}>
                {event.difficulty?.toUpperCase() || 'BEGINNER'}
              </span>
            </div>
          </div>
        )}

        <div className="p-8">
          {/* Meta Information */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3 text-sm text-gray-400 font-mono">
              <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-cyan-300">{formatDate(event.startDate)}</span>
            </div>
            {event.prizePool > 0 && (
              <div className="flex items-center space-x-2 text-sm font-bold font-mono bg-green-500/20 px-3 py-1 rounded-xl border border-green-500/40">
                <svg className="w-4 h-4 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
                <span className="text-green-300">${event.prizePool.toLocaleString()}</span>
              </div>
            )}
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-white mb-3 line-clamp-2 font-mono group-hover:text-cyan-300 transition-colors duration-300">
            {event.title}
          </h3>

          {/* Description */}
          <p className="text-gray-300 mb-6 line-clamp-3 leading-relaxed">
            {event.description || 'Elite cybersecurity challenge awaits...'}
          </p>

          {/* Participants & Organizer */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-6 flex-wrap gap-2">
              {event.maxParticipants > 0 && (
                <div className="flex items-center space-x-2 text-sm text-gray-400 font-mono bg-black/30 px-3 py-1 rounded-lg">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="text-purple-300 font-semibold">{event.currentParticipants || 0}/{event.maxParticipants}</span>
                </div>
              )}
              <div className="flex items-center space-x-2 text-sm text-gray-400 font-mono bg-black/30 px-3 py-1 rounded-lg">
                <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-cyan-300 font-semibold">{event.organizer || 'VulnHat Team'}</span>
              </div>
            </div>
          </div>

          {/* Categories */}
          {safeCategories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {safeCategories.slice(0, 3).map((category: string, index: number) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40 hover:bg-blue-500/30 transition-colors duration-300"
                >
                  {category}
                </span>
              ))}
              {safeCategories.length > 3 && (
                <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-mono font-bold bg-gray-500/20 text-gray-300 border border-gray-500/40">
                  +{safeCategories.length - 3} MORE
                </span>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={() => onViewDetails(event)}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-mono font-bold text-center py-3 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/40 transform hover:scale-105"
            >
              VIEW DETAILS →
            </button>
            {event.registrationLink && (
              <a
                href={event.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500/10 font-mono font-bold text-center py-3 px-6 rounded-xl hover:border-cyan-400 hover:text-cyan-200 transition-all duration-300 transform hover:scale-105"
              >
                REGISTER ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CTFEventsPage() {
  const [events, setEvents] = useState<any[]>([])
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Fetch CTF events on component mount
  useEffect(() => {
    fetchCTFEvents().then(setEvents)
  }, [])

  const handleViewDetails = (event: any) => {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedEvent(null)
  }

  return (
    <main className="min-h-screen bg-gray-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,rgba(239,68,68,0.12)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_70%,rgba(59,130,246,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(6,182,212,0.10)_0%,transparent_70%)]" />
      </div>

      {/* Animated Matrix Background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: `linear-gradient(rgba(6,182,212,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full bg-red-500/10 px-8 py-4 text-sm font-semibold text-red-400 backdrop-blur-sm mb-8 border border-red-500/20 shadow-lg shadow-red-500/10">
            <svg className="w-5 h-5 mr-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            <span className="font-mono tracking-wider">CAPTURE THE FLAG ARENA</span>
            <div className="w-2 h-2 bg-red-400 rounded-full ml-3 animate-pulse" />
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black bg-gradient-to-r from-white via-red-200 to-orange-300 bg-clip-text text-transparent mb-8 font-mono tracking-tight leading-tight">
            CTF EVENTS
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Test your <span className="text-transparent bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text font-semibold">elite hacking skills</span> in our 
            competitive Capture The Flag challenges. Prove your worth in the digital battlefield.
          </p>
        </div>

        {events.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16 relative">
            <div className="max-w-md mx-auto">
              <div className="relative bg-black/60 backdrop-blur-2xl border border-red-500/30 rounded-2xl p-12">
                {/* Holographic ring */}
                <div className="absolute -inset-3 rounded-2xl border border-red-400/30 animate-spin" style={{ animationDuration: '20s' }} />
                
                {/* Scan lines */}
                <div className="absolute inset-0 opacity-20" style={{
                  background: `repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 3px,
                    rgba(239, 68, 68, 0.1) 3px,
                    rgba(239, 68, 68, 0.1) 6px
                  )`
                }} />

                <div className="relative z-10">
                  <div className="text-red-400 mb-6">
                    <svg className="mx-auto h-16 w-16 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-red-300 mb-4 font-mono">
                    NO ACTIVE CHALLENGES
                  </h3>
                  <p className="text-gray-300 mb-6 font-mono text-sm">
                    Elite CTF competitions are being prepared. Sharpen your skills for the ultimate cybersecurity challenge!
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-black font-mono font-bold rounded-xl hover:from-red-400 hover:to-orange-400 transition-all duration-300 shadow-lg shadow-red-500/25"
                  >
                    RETURN TO BASE →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Events Grid */
          <>
            <div className="mb-12 relative">
              <div className="relative bg-black/40 backdrop-blur-2xl border border-red-500/30 rounded-2xl p-6">
                {/* Corner HUD elements */}
                <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-red-400/60" />
                <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-red-400/60" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-red-400/60" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-red-400/60" />

                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold text-red-300 font-mono tracking-wider">
                      ACTIVE MISSIONS
                    </h2>
                    <p className="text-gray-400 font-mono text-sm mt-1">
                      {events.length} CHALLENGE{events.length !== 1 ? 'S' : ''} DEPLOYED • DIFFICULTY: EXTREME
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                    <span className="text-red-400 font-mono text-xs font-bold tracking-wider">
                      COMBAT READY
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event: any, index: number) => (
                <div
                  key={event.id}
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`
                  }}
                >
                  <CTFEventCard event={event} onViewDetails={handleViewDetails} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* CTF Event Modal */}
      <CTFEventModal 
        event={selectedEvent} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
      />
    </main>
  )
}