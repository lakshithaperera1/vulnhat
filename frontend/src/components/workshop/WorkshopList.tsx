'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  CalendarDaysIcon,
  ClockIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  AcademicCapIcon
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
  return date.toLocaleDateString()
}

const isPast = (date: Date) => date < new Date()
const isFuture = (date: Date) => date > new Date()

interface Workshop {
  id: number
  title: string
  slug: string
  description: string
  startDate: string
  endDate: string
  status: 'upcoming' | 'ongoing' | 'completed'
  instructor: string
  maxParticipants: number
  currentParticipants: number
  price: number
  level: 'beginner' | 'intermediate' | 'advanced'
  duration: string
  category: string
  requirements: string[]
  whatYouLearn: string[]
}

export function WorkshopList() {
  const [workshops, setWorkshops] = useState<Workshop[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'ongoing' | 'completed'>('all')
  const [levelFilter, setLevelFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all')

  useEffect(() => {
    const fetchWorkshops = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/workshops`)
        if (response.ok) {
          const data = await response.json()
          setWorkshops(Array.isArray(data) ? data : [])
        } else {
          setWorkshops([])
        }
      } catch (error) {
        console.error('Failed to fetch workshops:', error)
        setWorkshops([])
      } finally {
        setLoading(false)
      }
    }

    fetchWorkshops()
  }, [])

  const filteredWorkshops = workshops.filter(workshop => {
    if (filter !== 'all' && workshop.status !== filter) return false
    if (levelFilter !== 'all' && workshop.level !== levelFilter) return false
    return true
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ongoing': return 'bg-green-500 text-white'
      case 'upcoming': return 'bg-blue-500 text-white'
      case 'completed': return 'bg-gray-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Workshops</h2>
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
    <div className="space-y-6" id="upcoming-workshops">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Workshops</h2>
        
        {/* Filter buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex rounded-lg bg-gray-100 dark:bg-gray-700 p-1">
            {['all', 'upcoming', 'ongoing', 'completed'].map((status) => (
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
          
          <div className="flex rounded-lg bg-gray-100 dark:bg-gray-700 p-1">
            {['all', 'beginner', 'intermediate', 'advanced'].map((level) => (
              <button
                key={level}
                onClick={() => setLevelFilter(level as any)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 capitalize ${
                  levelFilter === level
                    ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {filteredWorkshops.map((workshop, index) => (
          <motion.div
            key={workshop.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow duration-200"
          >
            <div className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(workshop.status)}`}>
                      {workshop.status.toUpperCase()}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(workshop.level)}`}>
                      {workshop.level}
                    </span>
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">
                      {workshop.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {workshop.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {workshop.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <CalendarDaysIcon className="h-4 w-4" />
                      {format(new Date(workshop.startDate), 'MMM dd, yyyy')}
                    </div>
                    <div className="flex items-center gap-1">
                      <ClockIcon className="h-4 w-4" />
                      {workshop.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <UserGroupIcon className="h-4 w-4" />
                      {workshop.currentParticipants}/{workshop.maxParticipants} participants
                    </div>
                    <div className="flex items-center gap-1">
                      <CurrencyDollarIcon className="h-4 w-4" />
                      {workshop.price === 0 ? 'Free' : `LKR ${workshop.price.toLocaleString()}`}
                    </div>
                    <div className="flex items-center gap-1">
                      <AcademicCapIcon className="h-4 w-4" />
                      {workshop.instructor}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">What you'll learn:</h4>
                      <ul className="text-sm text-gray-600 dark:text-gray-300 grid grid-cols-1 md:grid-cols-2 gap-1">
                        {workshop.whatYouLearn.slice(0, 4).map((item, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 lg:w-48">
                  {workshop.status === 'upcoming' && (
                    <Link
                      href={`/workshops/${workshop.slug}/register`}
                      className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-medium text-center transition-colors duration-200"
                    >
                      Register Now
                    </Link>
                  )}
                  {workshop.status === 'ongoing' && (
                    <Link
                      href={`/workshops/${workshop.slug}/join`}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium text-center transition-colors duration-200"
                    >
                      Join Live
                    </Link>
                  )}
                  {workshop.status === 'completed' && (
                    <Link
                      href={`/workshops/${workshop.slug}/materials`}
                      className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium text-center transition-colors duration-200"
                    >
                      View Materials
                    </Link>
                  )}
                  <Link
                    href={`/workshops/${workshop.slug}`}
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

      {filteredWorkshops.length === 0 && (
        <div className="text-center py-12">
          <AcademicCapIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No workshops found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {filter === 'all' && levelFilter === 'all'
              ? "There are no workshops scheduled at the moment."
              : `No workshops match your current filters.`
            }
          </p>
        </div>
      )}
    </div>
  )
}