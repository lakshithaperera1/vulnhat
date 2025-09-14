'use client'

import { motion } from 'framer-motion'
import { 
  ChartBarIcon, 
  ClockIcon, 
  CpuChipIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'

const stats = [
  {
    icon: ChartBarIcon,
    title: 'Skill Levels',
    description: 'Beginner to Expert',
    value: 'All Levels',
    color: 'bg-blue-500',
  },
  {
    icon: ClockIcon,
    title: 'Event Duration',
    description: 'Flexible timing',
    value: '2-48 hours',
    color: 'bg-green-500',
  },
  {
    icon: CpuChipIcon,
    title: 'Challenge Types',
    description: 'Diverse categories',
    value: '6+ Types',
    color: 'bg-purple-500',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Success Rate',
    description: 'Learning outcomes',
    value: '95%',
    color: 'bg-orange-500',
  },
]

export function CTFStats() {
  return (
    <div className="bg-white dark:bg-gray-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Why Join Our CTF Events?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Our CTF competitions are designed to challenge and educate participants of all skill levels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 ${stat.color} rounded-lg mb-4`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {stat.title}
              </h3>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Challenge Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Challenge Categories
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Web Security', color: 'bg-red-500' },
              { name: 'Cryptography', color: 'bg-blue-500' },
              { name: 'Forensics', color: 'bg-green-500' },
              { name: 'Reverse Engineering', color: 'bg-purple-500' },
              { name: 'Binary Exploitation', color: 'bg-orange-500' },
              { name: 'Miscellaneous', color: 'bg-pink-500' },
            ].map((category, index) => (
              <div
                key={category.name}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-sm border border-gray-200 dark:border-gray-700"
              >
                <div className={`w-3 h-3 ${category.color} rounded-full mx-auto mb-2`}></div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {category.name}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}