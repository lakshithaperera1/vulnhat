'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  UserGroupIcon, 
  DocumentTextIcon, 
  TrophyIcon, 
  AcademicCapIcon,
  ChatBubbleLeftRightIcon,
  EyeIcon,
  PlusIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline'

const fetcher = async (url: string) => {
  const token = localStorage.getItem('adminToken')
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
  
  if (!token) {
    throw new Error('No authentication token found')
  }
  
  const response = await fetch(`${apiUrl}${url}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    cache: 'no-store'
  })
  
  if (!response.ok) {
    console.error(`Failed to fetch ${url}:`, response.status, response.statusText)
    throw new Error(`HTTP ${response.status}: Failed to fetch data from ${url}`)
  }
  
  const data = await response.json()
  console.log(`Fetched ${url}:`, data) // Debug log
  return data
}

interface Stats {
  totalUsers: number
  totalBlogs: number
  totalCTFs: number
  totalWorkshops: number
  totalContacts: number
  totalViews: number
  publishedBlogs: number
  draftBlogs: number
  publishedCTFs: number
  draftCTFs: number
  publishedWorkshops: number
  draftWorkshops: number
  usersChange?: number
  blogsChange?: number
  ctfsChange?: number
  workshopsChange?: number
}

interface Activity {
  id: string
  type: 'blog' | 'ctf' | 'workshop'
  action: 'created' | 'published' | 'updated'
  title: string
  user: string
  timestamp: string
}

const StatCard = ({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  color = 'blue',
  subtitle
}: {
  title: string
  value: number | string
  change?: number
  icon: any
  color?: string
  subtitle?: string
}) => {
  const colorClasses = {
    blue: 'bg-blue-500 text-blue-100',
    green: 'bg-green-500 text-green-100',
    red: 'bg-red-500 text-red-100',
    purple: 'bg-purple-500 text-purple-100',
    yellow: 'bg-yellow-500 text-yellow-100',
    indigo: 'bg-indigo-500 text-indigo-100'
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`p-3 rounded-full ${colorClasses[color as keyof typeof colorClasses] || colorClasses.blue}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
      {change !== undefined && (
        <div className="mt-4 flex items-center">
          {change >= 0 ? (
            <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
          ) : (
            <ArrowTrendingDownIcon className="h-4 w-4 text-red-500 mr-1" />
          )}
          <span className={`text-sm font-medium ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {Math.abs(change)}%
          </span>
          <span className="text-sm text-gray-500 ml-1">from last month</span>
        </div>
      )}
    </div>
  )
}

const ActivityItem = ({ activity }: { activity: Activity }) => {
  const getActionColor = (action: string) => {
    switch (action) {
      case 'published': return 'text-green-600 bg-green-100'
      case 'created': return 'text-blue-600 bg-blue-100'
      case 'updated': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'blog': return '📝'
      case 'ctf': return '🏆'
      case 'workshop': return '🎓'
      default: return '📄'
    }
  }

  return (
    <div className="flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">
      <div className="flex-shrink-0 text-xl">
        {getTypeIcon(activity.type)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
          {activity.title}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {activity.action} by {activity.user}
        </p>
      </div>
      <div className="flex-shrink-0">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getActionColor(activity.action)}`}>
          {activity.action}
        </span>
      </div>
      <div className="flex-shrink-0 text-xs text-gray-400">
        {new Date(activity.timestamp).toLocaleDateString()}
      </div>
    </div>
  )
}

const QuickActionButton = ({ 
  href, 
  icon: Icon, 
  title, 
  description, 
  color = 'blue' 
}: {
  href: string
  icon: any
  title: string
  description: string
  color?: string
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 hover:bg-blue-100 text-blue-600 border-blue-200',
    green: 'bg-green-50 hover:bg-green-100 text-green-600 border-green-200',
    red: 'bg-red-50 hover:bg-red-100 text-red-600 border-red-200',
    purple: 'bg-purple-50 hover:bg-purple-100 text-purple-600 border-purple-200'
  }

  return (
    <Link 
      href={href}
      className={`block p-4 rounded-lg border-2 border-dashed transition-colors ${colorClasses[color as keyof typeof colorClasses] || colorClasses.blue}`}
    >
      <div className="flex items-center space-x-3">
        <Icon className="h-6 w-6" />
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm opacity-75">{description}</p>
        </div>
      </div>
    </Link>
  )
}

export function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [activity, setActivity] = useState<Activity[]>([])
  const [statsLoading, setStatsLoading] = useState(true)
  const [activityLoading, setActivityLoading] = useState(true)
  const [statsError, setStatsError] = useState<Error | null>(null)
  const [activityError, setActivityError] = useState<Error | null>(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load stats
        setStatsLoading(true)
        const statsData = await fetcher('/admin/stats')
        setStats(statsData)
        setStatsError(null)
      } catch (error) {
        setStatsError(error as Error)
      } finally {
        setStatsLoading(false)
      }

      try {
        // Load activity
        setActivityLoading(true)
        const activityData = await fetcher('/admin/activity')
        setActivity(Array.isArray(activityData) ? activityData : [])
        setActivityError(null)
      } catch (error) {
        setActivityError(error as Error)
      } finally {
        setActivityLoading(false)
      }
    }

    loadData()
  }, [])

  // Safe defaults
  const safeStats: Stats = stats || {
    totalUsers: 0,
    totalBlogs: 0,
    totalCTFs: 0,
    totalWorkshops: 0,
    totalContacts: 0,
    totalViews: 0,
    publishedBlogs: 0,
    draftBlogs: 0,
    publishedCTFs: 0,
    draftCTFs: 0,
    publishedWorkshops: 0,
    draftWorkshops: 0
  }

  const safeActivity: Activity[] = Array.isArray(activity) ? activity : []

  if (statsError || activityError) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="text-lg font-medium text-red-800">Error Loading Dashboard</h3>
          <p className="text-red-600 mt-1">
            {statsError?.message || activityError?.message || 'Failed to load dashboard data'}
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-3 bg-red-600 text-white px-4 py-2 rounded-md text-sm hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Overview of your VulnHat platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={safeStats.totalUsers}
          change={safeStats.usersChange}
          icon={UserGroupIcon}
          color="blue"
        />
        <StatCard
          title="Published Blogs"
          value={safeStats.publishedBlogs}
          change={safeStats.blogsChange}
          icon={DocumentTextIcon}
          color="green"
          subtitle={`${safeStats.draftBlogs} drafts`}
        />
        <StatCard
          title="CTF Events"
          value={safeStats.totalCTFs}
          change={safeStats.ctfsChange}
          icon={TrophyIcon}
          color="red"
          subtitle={`${safeStats.publishedCTFs} published`}
        />
        <StatCard
          title="Workshops"
          value={safeStats.totalWorkshops}
          change={safeStats.workshopsChange}
          icon={AcademicCapIcon}
          color="purple"
          subtitle={`${safeStats.publishedWorkshops} published`}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard
          title="Contact Messages"
          value={safeStats.totalContacts}
          icon={ChatBubbleLeftRightIcon}
          color="yellow"
        />
        <StatCard
          title="Total Views"
          value={safeStats.totalViews.toLocaleString()}
          icon={EyeIcon}
          color="indigo"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">Latest updates across your platform</p>
            </div>
            <div className="p-6">
              {activityLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="animate-pulse flex space-x-3">
                      <div className="rounded-full bg-gray-300 h-8 w-8"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : activityError ? (
                <div className="text-center py-8">
                  <div className="text-red-500 mb-2">
                    <svg className="h-8 w-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400">Failed to load activity</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">{(activityError as any)?.message || 'Unknown error'}</p>
                </div>
              ) : safeActivity.length > 0 ? (
                <div className="space-y-1">
                  {safeActivity.map((item) => (
                    <ActivityItem key={item.id} activity={item} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <DocumentTextIcon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">No recent activity</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">Start creating content to see activity here</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">Create new content</p>
            </div>
            <div className="p-6 space-y-4">
              <QuickActionButton
                href="/admin/blogs/new"
                icon={DocumentTextIcon}
                title="Create New Blog Post"
                description="Write and publish a new article"
                color="green"
              />
              <QuickActionButton
                href="/admin/ctf/new"
                icon={TrophyIcon}
                title="Create CTF Event"
                description="Set up a new security challenge"
                color="red"
              />
              <QuickActionButton
                href="/admin/workshops/new"
                icon={AcademicCapIcon}
                title="Create Workshop"
                description="Schedule a new learning session"
                color="purple"
              />
              <QuickActionButton
                href="/admin/users"
                icon={UserGroupIcon}
                title="Manage Users"
                description="View and manage user accounts"
                color="blue"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}