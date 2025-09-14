'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { 
  ArrowLeftIcon, 
  AcademicCapIcon,
  PlusIcon,
  MinusIcon,
  CurrencyDollarIcon,
  CalendarIcon
} from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

interface WorkshopFormData {
  title: string
  slug: string
  description: string
  content: string
  featuredImage: string
  startDate: string
  endDate: string
  duration: string
  location: string
  meetingLink: string
  registrationLink: string
  maxParticipants: string
  price: string
  prerequisites: string
  topics: string
  whatYouLearn: string
  agenda: string
  materials: string
  instructorBio: string
  type: string
  level: string
  certificate: boolean
  isPublished: boolean
  isFeatured: boolean
}

interface WorkshopFormProps {
  workshopId?: number
}

const initialFormData: WorkshopFormData = {
  title: '',
  slug: '',
  description: '',
  content: '',
  featuredImage: '',
  startDate: '',
  endDate: '',
  duration: '120',
  location: 'Online',
  meetingLink: '',
  registrationLink: '',
  maxParticipants: '50',
  price: '0',
  prerequisites: 'Basic web development knowledge, Understanding of HTTP protocol',
  topics: 'Web Security Fundamentals, OWASP Top 10, Secure Coding',
  whatYouLearn: 'Identify security vulnerabilities, Implement secure practices, Use security testing tools',
  agenda: '14:00-14:30 Introduction, 14:30-15:30 OWASP Top 10, 15:30-16:00 Hands-on Lab',
  materials: 'Workshop slides, Lab exercises, Security checklist',
  instructorBio: '',
  type: 'online',
  level: 'beginner',
  certificate: true,
  isPublished: false,
  isFeatured: false
}

export function WorkshopForm({ workshopId }: WorkshopFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState<WorkshopFormData>(initialFormData)
  const router = useRouter()

  useEffect(() => {
    if (workshopId) {
      fetchWorkshopData()
    }
  }, [workshopId])

  const fetchWorkshopData = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/workshops/${workshopId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if (response.ok) {
        const workshop = await response.json()
        setFormData({
          title: workshop.title || '',
          slug: workshop.slug || '',
          description: workshop.description || '',
          content: workshop.content || '',
          featuredImage: workshop.featuredImage || '',
          startDate: workshop.startDate ? new Date(workshop.startDate).toISOString().slice(0, 16) : '',
          endDate: workshop.endDate ? new Date(workshop.endDate).toISOString().slice(0, 16) : '',
          duration: workshop.duration?.toString() || '120',
          location: workshop.location || 'Online',
          meetingLink: workshop.meetingLink || '',
          registrationLink: workshop.registrationLink || '',
          maxParticipants: workshop.maxParticipants?.toString() || '50',
          price: workshop.price?.toString() || '0',
          prerequisites: Array.isArray(workshop.prerequisites) ? workshop.prerequisites.join(', ') : '',
          topics: Array.isArray(workshop.topics) ? workshop.topics.join(', ') : '',
          whatYouLearn: Array.isArray(workshop.whatYouLearn) ? workshop.whatYouLearn.join(', ') : '',
          agenda: Array.isArray(workshop.agenda) ? workshop.agenda.map((a: any) => typeof a === 'object' ? `${a.time} ${a.topic}` : a).join(', ') : '',
          materials: Array.isArray(workshop.materials) ? workshop.materials.join(', ') : '',
          instructorBio: workshop.instructorBio || '',
          type: workshop.type || 'online',
          level: workshop.level || 'beginner',
          certificate: workshop.certificate || false,
          isPublished: workshop.isPublished || false,
          isFeatured: workshop.isFeatured || false
        })
      }
    } catch (error) {
      console.error('Failed to fetch workshop data:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const token = localStorage.getItem('adminToken')
      const url = workshopId 
        ? `${process.env.NEXT_PUBLIC_API_URL}/admin/workshops/${workshopId}`
        : `${process.env.NEXT_PUBLIC_API_URL}/admin/workshops`
      
      const submitData = {
        ...formData,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        duration: parseInt(formData.duration) || 120,
        maxParticipants: parseInt(formData.maxParticipants) || 50,
        price: parseFloat(formData.price) || 0,
        prerequisites: formData.prerequisites.split(',').map(p => p.trim()).filter(p => p),
        topics: formData.topics.split(',').map(t => t.trim()).filter(t => t),
        whatYouLearn: formData.whatYouLearn.split(',').map(w => w.trim()).filter(w => w),
        agenda: formData.agenda.split(',').map(a => a.trim()).filter(a => a),
        materials: formData.materials.split(',').map(m => m.trim()).filter(m => m),
        certificate: formData.certificate,
        isPublished: formData.isPublished,
        isFeatured: formData.isFeatured
      }
      
      const response = await fetch(url, {
        method: workshopId ? 'PUT' : 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submitData)
      })

      if (response.ok) {
        toast.success(workshopId ? 'Workshop updated successfully!' : 'Workshop created successfully!')
        router.push('/admin/workshops')
      } else {
        const error = await response.json()
        toast.error(error.message || 'Failed to save workshop')
      }
    } catch (error) {
      console.error('Save error:', error)
      toast.error('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const updateField = (field: keyof WorkshopFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {workshopId ? 'Edit Workshop' : 'Create New Workshop'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Fill in all the details for your workshop
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* Basic Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Workshop Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => updateField('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Featured Image URL
              </label>
              <input
                type="url"
                value={formData.featuredImage}
                onChange={(e) => updateField('featuredImage', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="https://images.unsplash.com/..."
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Full Content
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => updateField('content', e.target.value)}
              rows={5}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="Detailed workshop content..."
            />
          </div>

          {/* Schedule & Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Start Date & Time
              </label>
              <input
                type="datetime-local"
                value={formData.startDate}
                onChange={(e) => updateField('startDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                End Date & Time
              </label>
              <input
                type="datetime-local"
                value={formData.endDate}
                onChange={(e) => updateField('endDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Duration (minutes)
              </label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => updateField('duration', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Max Participants
              </label>
              <input
                type="number"
                value={formData.maxParticipants}
                onChange={(e) => updateField('maxParticipants', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => updateField('location', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Online, Conference Room, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Price ($)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => updateField('price', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Meeting Link (for online workshops)
              </label>
              <input
                type="url"
                value={formData.meetingLink}
                onChange={(e) => updateField('meetingLink', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="https://zoom.us/j/..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Registration Link
              </label>
              <input
                type="url"
                value={formData.registrationLink}
                onChange={(e) => updateField('registrationLink', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="https://eventbrite.com/..."
              />
            </div>
          </div>

          {/* Settings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Workshop Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => updateField('type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="online">Online</option>
                <option value="in-person">In-Person</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Difficulty Level
              </label>
              <select
                value={formData.level}
                onChange={(e) => updateField('level', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>
            </div>

            <div className="flex items-center space-x-4 pt-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.certificate}
                  onChange={(e) => updateField('certificate', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Certificate</span>
              </label>
            </div>
          </div>

          {/* Content Lists */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Prerequisites (comma-separated)
              </label>
              <textarea
                value={formData.prerequisites}
                onChange={(e) => updateField('prerequisites', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Basic web development, HTTP protocol knowledge, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Topics Covered (comma-separated)
              </label>
              <textarea
                value={formData.topics}
                onChange={(e) => updateField('topics', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Web Security, OWASP Top 10, Secure Coding, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                What You'll Learn (comma-separated)
              </label>
              <textarea
                value={formData.whatYouLearn}
                onChange={(e) => updateField('whatYouLearn', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Identify vulnerabilities, Implement security measures, Use testing tools, etc."
              />
            </div>
          </div>

          {/* Publishing Options */}
          <div className="flex items-center space-x-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.isPublished}
                onChange={(e) => updateField('isPublished', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
              />
              <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">Publish immediately</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => updateField('isFeatured', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
              />
              <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">Featured workshop</span>
            </label>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Saving...' : (workshopId ? 'Update Workshop' : 'Create Workshop')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}