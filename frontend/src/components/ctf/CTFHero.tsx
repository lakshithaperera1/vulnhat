'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  TrophyIcon, 
  UserGroupIcon, 
  ClockIcon,
  FireIcon
} from '@heroicons/react/24/outline'

export function CTFHero() {
  return (
    <div className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-800 overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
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
            duration: 15,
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
          <div className="inline-flex items-center rounded-full bg-red-500/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm mb-8">
            <FireIcon className="h-4 w-4 mr-2" />
            Compete • Learn • Conquer
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Capture The Flag
            <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Competitions
            </span>
          </h1>

          <p className="text-xl text-red-100 max-w-3xl mx-auto mb-8">
            Challenge yourself in our exciting CTF events. Solve puzzles, crack codes, 
            and compete with the best cybersecurity minds in Sri Lanka.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="#upcoming-events"
              className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-red-50 transition-colors duration-200 inline-flex items-center"
            >
              <TrophyIcon className="h-5 w-5 mr-2" />
              View Events
            </Link>
            <Link
              href="/ctf/leaderboard"
              className="border-2 border-white/30 bg-white/10 text-white px-8 py-4 rounded-lg font-semibold backdrop-blur-sm hover:bg-white/20 transition-colors duration-200 inline-flex items-center"
            >
              <UserGroupIcon className="h-5 w-5 mr-2" />
              Leaderboard
            </Link>
          </div>

          {/* Quick stats - will be populated from API */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">-</div>
              <div className="text-red-200 text-sm">Events Hosted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">-</div>
              <div className="text-red-200 text-sm">Participants</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">-</div>
              <div className="text-red-200 text-sm">Challenges</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}