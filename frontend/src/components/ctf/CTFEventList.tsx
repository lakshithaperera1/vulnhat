'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  CalendarDaysIcon,
  ClockIcon,
  UserGroupIcon,
  TrophyIcon,
  PlayIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'
// Simple date formatting functions
const format = (date: Date, formatStr: string) => {
  if (formatStr === 'MMM dd, yyyy') {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: '2-digit', 
      year: 'numeric' 
    })
  }
  if (formatStr === 'HH:mm') {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      hour12: false 
    })
  }
  return date.toLocaleDateString()
}

const isPast = (date: Date) => date < new Date()
const isFuture = (date: Date) => date > new Date()

interface CTFEvent {
  id: number
  title: string
  slug: string
  description: string
  startDate: string
  endDate: string
  status: 'upcoming' | 'live' | 'ended'
  maxParticipants?: number
  currentParticipants: number
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  prizePool?: string
  categories: string[]
}

export function CTFEventList() {
  const [events, setEvents] = useState<CTFEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'live' | 'ended'>('all')

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ctf`)
        if (response.ok) {
          const data = await response.json()
          setEvents(Array.isArray(data) ? data : [])
        } else {
          setEvents([])
        }
      } catch (error) {
        console.error('Failed to fetch CTF events:', error)
        setEvents([])
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const filteredEvents = events.filter(event => 
    filter === 'all' || event.status === filter
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-red-500 text-white'
      case 'upcoming': return 'bg-blue-500 text-white'
      case 'ended': return 'bg-gray-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">CTF Events</h2>
        <div className="grid gap-6">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 animate-pulse">
              <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mb-4"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6" id="upcoming-events">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">CTF Events</h2>
        
        {/* Filter buttons */}
        <div className="flex rounded-lg bg-gray-100 dark:bg-gray-700 p-1">
          {['all', 'upcoming', 'live', 'ended'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as any)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 capitalize ${
                filter === status
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6">
        {filteredEvents.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow duration-200"
          >
            <div className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                      {event.status === 'live' && <PlayIcon className="inline h-3 w-3 mr-1" />}
                      {event.status === 'ended' && <CheckCircleIcon className="inline h-3 w-3 mr-1" />}
                      {event.status.toUpperCase()}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(event.difficulty)}`}>
                      {event.difficulty}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {event.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {event.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <CalendarDaysIcon className="h-4 w-4" />
                      {format(new Date(event.startDate), 'MMM dd, yyyy')}
                    </div>
                    <div className="flex items-center gap-1">
                      <ClockIcon className="h-4 w-4" />
                      {format(new Date(event.startDate), 'HH:mm')} - {format(new Date(event.endDate), 'HH:mm')}
                    </div>
                    <div className="flex items-center gap-1">
                      <UserGroupIcon className="h-4 w-4" />
                      {event.currentParticipants}{event.maxParticipants && `/${event.maxParticipants}`} participants
                    </div>
                    {event.prizePool && (
                      <div className="flex items-center gap-1">
                        <TrophyIcon className="h-4 w-4" />
                        {event.prizePool}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {event.categories.map((category) => (
                      <span
                        key={category}
                        className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 text-xs rounded"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 lg:w-48">
                  {event.status === 'upcoming' && (
                    <Link
                      href={`/ctf/${event.slug}/register`}
                      className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-medium text-center transition-colors duration-200"
                    >
                      Register Now
                    </Link>
                  )}
                  {event.status === 'live' && (
                    <Link
                      href={`/ctf/${event.slug}/challenges`}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium text-center transition-colors duration-200"
                    >
                      Join Live
                    </Link>
                  )}
                  {event.status === 'ended' && (
                    <Link
                      href={`/ctf/${event.slug}/results`}
                      className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium text-center transition-colors duration-200"
                    >
                      View Results
                    </Link>
                  )}
                  <Link
                    href={`/ctf/${event.slug}`}
                    className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-6 py-2 rounded-lg font-medium text-center transition-colors duration-200"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <TrophyIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No {filter !== 'all' ? filter : ''} events found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {filter === 'all' 
              ? "There are no CTF events scheduled at the moment."
              : `There are no ${filter} CTF events at the moment.`
            }
          </p>
        </div>
      )}
    </div>
  )
}