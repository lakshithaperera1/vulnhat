'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  PlusIcon,
  PencilIcon,
  TrashIcon,
  PlayIcon,
  StopIcon,
  MagnifyingGlassIcon,
  TrophyIcon
} from '@heroicons/react/24/outline'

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
  createdAt: string
  updatedAt: string
}

export function CTFManager() {
  const [ctfs, setCTFs] = useState<CTFEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'live' | 'ended'>('all')

  useEffect(() => {
    fetchCTFs()
  }, [])

  const fetchCTFs = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/ctf`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        const data = await response.json()
        setCTFs(Array.isArray(data) ? data : [])
      }
    } catch (error) {
      console.error('Failed to fetch CTF events:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this CTF event?')) return

    try {
      const token = localStorage.getItem('adminToken')
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/ctf/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        setCTFs(ctfs.filter(ctf => ctf.id !== id))
      }
    } catch (error) {
      console.error('Failed to delete CTF event:', error)
    }
  }

  const handleStatusChange = async (id: number, status: string) => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/ctf/${id}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      })

      if (response.ok) {
        setCTFs(ctfs.map(ctf => 
          ctf.id === id ? { ...ctf, status: status as any } : ctf
        ))
      }
    } catch (error) {
      console.error('Failed to update CTF status:', error)
    }
  }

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

  const filteredCTFs = ctfs.filter(ctf => {
    const matchesSearch = ctf.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ctf.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    if (filter === 'all') return matchesSearch
    return matchesSearch && ctf.status === filter
  })

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-1/4 mb-6"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-300 dark:bg-gray-600 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">CTF Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Create and manage CTF competitions</p>
        </div>
        <Link
          href="/admin/ctf/new"
          className="inline-flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-200"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          New CTF Event
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search CTF events..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="all">All Events</option>
          <option value="upcoming">Upcoming</option>
          <option value="live">Live</option>
          <option value="ended">Ended</option>
        </select>
      </div>

      {/* CTF List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        {filteredCTFs.length > 0 ? (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredCTFs.map((ctf) => (
              <div key={ctf.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {ctf.title}
                      </h3>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(ctf.status)}`}>
                        {ctf.status.toUpperCase()}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded ${getDifficultyColor(ctf.difficulty)}`}>
                        {ctf.difficulty}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                      {ctf.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                      <span>
                        {new Date(ctf.startDate).toLocaleDateString()} - {new Date(ctf.endDate).toLocaleDateString()}
                      </span>
                      <span>•</span>
                      <span>{ctf.currentParticipants}{ctf.maxParticipants && `/${ctf.maxParticipants}`} participants</span>
                      {ctf.prizePool && (
                        <>
                          <span>•</span>
                          <span className="flex items-center">
                            <TrophyIcon className="h-4 w-4 mr-1" />
                            {ctf.prizePool}
                          </span>
                        </>
                      )}
                    </div>
                    
                    {ctf.categories.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {ctf.categories.map((category, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 text-xs rounded"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    {ctf.status === 'upcoming' && (
                      <button
                        onClick={() => handleStatusChange(ctf.id, 'live')}
                        className="p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900 rounded-lg transition-colors duration-200"
                        title="Start Event"
                      >
                        <PlayIcon className="h-5 w-5" />
                      </button>
                    )}
                    
                    {ctf.status === 'live' && (
                      <button
                        onClick={() => handleStatusChange(ctf.id, 'ended')}
                        className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors duration-200"
                        title="End Event"
                      >
                        <StopIcon className="h-5 w-5" />
                      </button>
                    )}
                    
                    <Link
                      href={`/admin/ctf/${ctf.id}/edit`}
                      className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg transition-colors duration-200"
                      title="Edit"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </Link>
                    
                    <button
                      onClick={() => handleDelete(ctf.id)}
                      className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors duration-200"
                      title="Delete"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="text-gray-400 mb-4">
              <TrophyIcon className="mx-auto h-12 w-12" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No CTF events found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {searchQuery || filter !== 'all' 
                ? 'Try adjusting your search or filters.'
                : 'Get started by creating your first CTF event.'
              }
            </p>
            {!searchQuery && filter === 'all' && (
              <Link
                href="/admin/ctf/new"
                className="inline-flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-200"
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                Create CTF Event
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}