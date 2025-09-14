'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  AcademicCapIcon, 
  UserGroupIcon, 
  ClockIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline'

export function WorkshopHero() {
  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/5 rounded-full"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center rounded-full bg-blue-500/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm mb-8">
            <BookOpenIcon className="h-4 w-4 mr-2" />
            Learn • Practice • Master
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Cybersecurity
            <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Workshops
            </span>
          </h1>

          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Learn from industry experts through hands-on workshops covering various cybersecurity domains. 
            From beginner-friendly sessions to advanced technical deep-dives.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="#upcoming-workshops"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200 inline-flex items-center"
            >
              <AcademicCapIcon className="h-5 w-5 mr-2" />
              Browse Workshops
            </Link>
            <Link
              href="/workshops/schedule"
              className="border-2 border-white/30 bg-white/10 text-white px-8 py-4 rounded-lg font-semibold backdrop-blur-sm hover:bg-white/20 transition-colors duration-200 inline-flex items-center"
            >
              <ClockIcon className="h-5 w-5 mr-2" />
              View Schedule
            </Link>
          </div>

          {/* Quick stats - will be populated from API */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">-</div>
              <div className="text-blue-200 text-sm">Workshops</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">-</div>
              <div className="text-blue-200 text-sm">Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">-</div>
              <div className="text-blue-200 text-sm">Expert Trainers</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}