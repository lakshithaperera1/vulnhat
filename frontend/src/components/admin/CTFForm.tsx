'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { 
  ArrowLeftIcon, 
  TrophyIcon,
  PlusIcon,
  MinusIcon,
  CalendarIcon
} from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

interface CTFFormData {
  title: string
  slug: string
  description: string
  content: string
  featuredImage: string
  startDate: string
  endDate: string
  status: 'upcoming' | 'live' | 'ended'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  maxParticipants?: number
  prizePool?: string
  registrationLink: string
  platformUrl: string
  rules?: string
  categories: string
  isPublished: boolean
  isFeatured: boolean
}

interface CTFFormProps {
  ctfId?: number
}

export function CTFForm({ ctfId }: CTFFormProps) {
  const [loading, setLoading] = useState(false)
  const [categoryInput, setCategoryInput] = useState('')
  const router = useRouter()
  
  const { register, handleSubmit, formState: { errors }, watch, setValue, getValues } = useForm<CTFFormData>({
    defaultValues: {
      status: 'upcoming',
      difficulty: 'intermediate',
      categories: '',
      isPublished: false,
      isFeatured: false
    }
  })

  const watchTitle = watch('title')
  const watchCategories = watch('categories') || ''

  useEffect(() => {
    if (ctfId) {
      fetchCTFData()
    }
  }, [ctfId])

  // Auto-generate slug from title
  useEffect(() => {
    if (watchTitle && !ctfId) {
      const slug = watchTitle
        .toLowerCase()
        .replace(/[^a-z0-9 -]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim()
      setValue('slug', slug)
    }
  }, [watchTitle, setValue, ctfId])

  const fetchCTFData = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/ctf/${ctfId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if (response.ok) {
        const ctf = await response.json()
        setValue('title', ctf.title)
        setValue('slug', ctf.slug)
        setValue('description', ctf.description)
        setValue('content', ctf.content)
        setValue('featuredImage', ctf.featuredImage)
        setValue('startDate', ctf.startDate.slice(0, 16)) // Format for datetime-local
        setValue('endDate', ctf.endDate.slice(0, 16))
        setValue('status', ctf.status)
        setValue('maxParticipants', ctf.maxParticipants)
        setValue('difficulty', ctf.difficulty)
        setValue('prizePool', ctf.prizePool)
        setValue('registrationLink', ctf.registrationLink)
        setValue('platformUrl', ctf.platformUrl)
        setValue('categories', Array.isArray(ctf.categories) ? ctf.categories.join(', ') : (ctf.categories || ''))
        setValue('rules', ctf.rules)
        setValue('isPublished', ctf.isPublished)
        setValue('isFeatured', ctf.isFeatured)
      }
    } catch (error) {
      console.error('Failed to fetch CTF data:', error)
    }
  }

  const onSubmit = async (data: CTFFormData) => {
    setLoading(true)
    
    try {
      const token = localStorage.getItem('adminToken')
      const url = ctfId 
        ? `${process.env.NEXT_PUBLIC_API_URL}/admin/ctf/${ctfId}`
        : `${process.env.NEXT_PUBLIC_API_URL}/admin/ctf`
      
      // Convert datetime-local format to ISO string
      const submitData = {
        ...data,
        startDate: new Date(data.startDate).toISOString(),
        endDate: new Date(data.endDate).toISOString(),
        rules: data.rules ? data.rules.split(',').map((r: string) => r.trim()).filter((r: string) => r) : [],
        categories: data.categories ? data.categories.split(',').map((c: string) => c.trim()).filter((c: string) => c) : [],
      }
      
      const response = await fetch(url, {
        method: ctfId ? 'PUT' : 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submitData)
      })

      if (response.ok) {
        toast.success(ctfId ? 'CTF event updated successfully!' : 'CTF event created successfully!')
        router.push('/admin/ctf')
      } else {
        const error = await response.json()
        toast.error(error.message || 'Failed to save CTF event')
      }
    } catch (error) {
      console.error('Save error:', error)
      toast.error('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Category handling removed - using simple textarea input

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <TrophyIcon className="h-8 w-8 text-red-500" />
            {ctfId ? 'Edit CTF Event' : 'Create New CTF Event'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {ctfId ? 'Update your CTF competition' : 'Create a new CTF competition for the community'}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Basic Information</h3>
            
            <div className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Event Title *
                </label>
                <input
                  {...register('title', { required: 'Event title is required' })}
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., VulnHat Winter CTF 2024"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.title.message}</p>
                )}
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  URL Slug *
                </label>
                <input
                  {...register('slug', { required: 'URL slug is required' })}
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="vulnhat-winter-ctf-2024"
                />
                {errors.slug && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.slug.message}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description *
                </label>
                <textarea
                  {...register('description', { required: 'Description is required' })}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Describe your CTF event, its objectives, and what participants can expect..."
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.description.message}</p>
                )}
              </div>

              {/* Featured Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Featured Image URL
                </label>
                <input
                  {...register('featuredImage')}
                  type="url"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <CalendarIcon className="h-5 w-5" />
              Schedule
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Start Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Start Date & Time *
                </label>
                <input
                  {...register('startDate', { required: 'Start date is required' })}
                  type="datetime-local"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                {errors.startDate && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.startDate.message}</p>
                )}
              </div>

              {/* End Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  End Date & Time *
                </label>
                <input
                  {...register('endDate', { required: 'End date is required' })}
                  type="datetime-local"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                {errors.endDate && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.endDate.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Additional Information</h3>
            
            <div className="space-y-4">
              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Details
                </label>
                <textarea
                  {...register('content')}
                  rows={5}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Detailed CTF information, challenges overview, scoring system..."
                />
              </div>

              {/* Rules */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Rules & Guidelines
                </label>
                <textarea
                  {...register('rules')}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter the rules and guidelines for this CTF event..."
                />
              </div>

              {/* Categories */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Challenge Categories (comma-separated)
                </label>
                <textarea
                  {...register('categories')}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Web Security, Cryptography, Reverse Engineering, Forensics, Binary Exploitation"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status & Details */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Event Details</h3>
            
            <div className="space-y-4">
              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Status
                </label>
                <select
                  {...register('status')}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="live">Live</option>
                  <option value="ended">Ended</option>
                </select>
              </div>

              {/* Difficulty */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Difficulty Level
                </label>
                <select
                  {...register('difficulty')}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              {/* Max Participants */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Max Participants
                </label>
                <input
                  {...register('maxParticipants')}
                  type="number"
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Leave empty for unlimited"
                />
              </div>

              {/* Prize Pool */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Prize Pool
                </label>
                <input
                  {...register('prizePool')}
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., LKR 50,000"
                />
              </div>
            </div>
          </div>

          {/* Publishing Options */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Publishing Options</h3>
            
            <div className="flex items-center space-x-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...register('isPublished')}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">Publish immediately</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...register('isFeatured')}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">Featured event</span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Actions</h3>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-md transition-colors duration-200 disabled:opacity-50"
            >
              <TrophyIcon className="h-4 w-4 mr-2" />
              {loading ? 'Saving...' : (ctfId ? 'Update Event' : 'Create Event')}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}