'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from '@heroicons/react/24/solid'
import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline'

const testimonials = [
  {
    id: 1,
    name: 'Kasun Perera',
    role: 'Senior Security Analyst',
    company: 'CyberSec Lanka',
    image: '/avatars/kasun.jpg',
    rating: 5,
    quote: 'VulnHat has been instrumental in advancing my cybersecurity career. The hands-on CTF events and expert workshops provided me with practical skills that I use daily in my job.',
    gradient: 'from-blue-600 to-purple-600'
  },
  {
    id: 2,
    name: 'Nimasha Silva',
    role: 'Cybersecurity Consultant',
    company: 'SecureNet Solutions',
    image: '/avatars/nimasha.jpg',
    rating: 5,
    quote: 'The community at VulnHat is exceptional. I\'ve made valuable connections and learned cutting-edge techniques that have helped me stay ahead in this rapidly evolving field.',
    gradient: 'from-cyan-600 to-blue-600'
  },
  {
    id: 3,
    name: 'Ravindu Jayasinghe',
    role: 'Penetration Tester',
    company: 'InfoSec Pro',
    image: '/avatars/ravindu.jpg',
    rating: 5,
    quote: 'From beginner to professional, VulnHat supported my journey every step of the way. The mentorship and resources available here are unmatched in Sri Lanka.',
    gradient: 'from-purple-600 to-pink-600'
  },
  {
    id: 4,
    name: 'Tharushi Fernando',
    role: 'Security Researcher',
    company: 'TechGuard Labs',
    image: '/avatars/tharushi.jpg',
    rating: 5,
    quote: 'The collaborative environment and access to real-world projects through VulnHat have accelerated my research and opened doors to international opportunities.',
    gradient: 'from-green-600 to-teal-600'
  }
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center rounded-full bg-cyan-500/10 px-6 py-3 text-sm font-medium text-cyan-400 backdrop-blur-sm mb-6 border border-cyan-500/20">
            <StarIcon className="h-4 w-4 mr-2 text-yellow-400" />
            Success Stories
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold font-mono bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent mb-6 tracking-tight">
            What Our Members Say
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Hear from cybersecurity professionals who have grown their careers with VulnHat
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="relative bg-gray-800/60 backdrop-blur-xl rounded-3xl p-12 border border-cyan-500/20 shadow-2xl">
            {/* Gradient background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${testimonials[currentIndex].gradient} opacity-5 rounded-3xl`} />
            
            {/* Quote icon */}
            <div className="absolute -top-6 left-12">
              <div className={`bg-gradient-to-r ${testimonials[currentIndex].gradient} p-4 rounded-2xl shadow-lg`}>
                <ChatBubbleLeftRightIcon className="h-8 w-8 text-white" />
              </div>
            </div>

            <div className="relative z-10 text-center">
              {/* Rating */}
              <div className="flex justify-center mb-8">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <StarIcon key={i} className="h-6 w-6 text-yellow-400 mx-1" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-2xl lg:text-3xl font-medium text-gray-200 mb-12 leading-relaxed italic">
                "{testimonials[currentIndex].quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center space-x-6">
                <div className="relative">
                  <div className={`absolute inset-0 bg-gradient-to-r ${testimonials[currentIndex].gradient} rounded-full blur-lg opacity-50`} />
                  <div className="relative w-16 h-16 bg-gradient-to-r from-gray-600 to-gray-700 rounded-full flex items-center justify-center text-white font-bold text-xl border-2 border-gray-500">
                    {testimonials[currentIndex].name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-xl font-bold text-white font-mono">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-cyan-400 font-medium">
                    {testimonials[currentIndex].role}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {testimonials[currentIndex].company}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-center mt-12 space-x-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevTestimonial}
            className="p-4 rounded-full bg-gray-800/60 border border-cyan-500/20 text-cyan-400 hover:bg-gray-700/60 hover:border-cyan-400/40 transition-all duration-300"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </motion.button>

          {/* Dots indicator */}
          <div className="flex space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-cyan-400 scale-125' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextTestimonial}
            className="p-4 rounded-full bg-gray-800/60 border border-cyan-500/20 text-cyan-400 hover:bg-gray-700/60 hover:border-cyan-400/40 transition-all duration-300"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </motion.button>
        </div>

        {/* All testimonials preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {testimonials.map((testimonial, index) => (
            <motion.button
              key={testimonial.id}
              onClick={() => setCurrentIndex(index)}
              whileHover={{ scale: 1.05 }}
              className={`p-6 rounded-2xl text-left transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-gray-800/80 border-2 border-cyan-400/40'
                  : 'bg-gray-800/40 border border-gray-700/50 hover:border-cyan-500/30'
              }`}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-gray-600 to-gray-700 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-gray-400 text-xs">
                    {testimonial.role}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 text-sm line-clamp-3">
                {testimonial.quote}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}