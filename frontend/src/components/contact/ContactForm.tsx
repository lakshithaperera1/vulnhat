'use client'

import { useState } from 'react'

export function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitted(true)
    setIsSubmitting(false)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ fullName: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mb-6 animate-pulse">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-green-300 mb-4 font-mono">MESSAGE TRANSMITTED ✓</h3>
        <p className="text-gray-300 font-mono">Your encrypted message has been received. We'll respond within 24 hours.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Name and Email Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name Field */}
        <div className="group">
          <label htmlFor="fullName" className="block text-sm font-bold text-green-300 mb-3 font-mono tracking-wider">
            FULL NAME <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              className="relative w-full px-4 py-4 bg-black/60 border-2 border-green-500/30 rounded-xl text-white placeholder-gray-400 font-mono focus:border-green-400 focus:ring-2 focus:ring-green-400/20 focus:outline-none transition-all duration-300 hover:border-green-400/60 backdrop-blur-sm"
            />
            {/* Tech corner indicators */}
            <div className="absolute top-1 left-1 w-2 h-2 border-l border-t border-green-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-1 right-1 w-2 h-2 border-r border-t border-green-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>

        {/* Email Field */}
        <div className="group">
          <label htmlFor="email" className="block text-sm font-bold text-green-300 mb-3 font-mono tracking-wider">
            EMAIL ADDRESS <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email address"
              className="relative w-full px-4 py-4 bg-black/60 border-2 border-green-500/30 rounded-xl text-white placeholder-gray-400 font-mono focus:border-green-400 focus:ring-2 focus:ring-green-400/20 focus:outline-none transition-all duration-300 hover:border-green-400/60 backdrop-blur-sm"
            />
            <div className="absolute top-1 left-1 w-2 h-2 border-l border-t border-green-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-1 right-1 w-2 h-2 border-r border-t border-green-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      </div>

      {/* Subject Field */}
      <div className="group">
        <label htmlFor="subject" className="block text-sm font-bold text-green-300 mb-3 font-mono tracking-wider">
          SUBJECT <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            placeholder="What's this about?"
            className="relative w-full px-4 py-4 bg-black/60 border-2 border-green-500/30 rounded-xl text-white placeholder-gray-400 font-mono focus:border-green-400 focus:ring-2 focus:ring-green-400/20 focus:outline-none transition-all duration-300 hover:border-green-400/60 backdrop-blur-sm"
          />
          <div className="absolute top-1 left-1 w-2 h-2 border-l border-t border-green-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-1 right-1 w-2 h-2 border-r border-t border-green-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {/* Message Field */}
      <div className="group">
        <label htmlFor="message" className="block text-sm font-bold text-green-300 mb-3 font-mono tracking-wider">
          MESSAGE <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            placeholder="Tell us more about your inquiry..."
            className="relative w-full px-4 py-4 bg-black/60 border-2 border-green-500/30 rounded-xl text-white placeholder-gray-400 font-mono focus:border-green-400 focus:ring-2 focus:ring-green-400/20 focus:outline-none transition-all duration-300 hover:border-green-400/60 backdrop-blur-sm resize-none"
          />
          <div className="absolute top-1 left-1 w-2 h-2 border-l border-t border-green-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-1 right-1 w-2 h-2 border-r border-t border-green-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-1 left-1 w-2 h-2 border-l border-b border-green-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-1 right-1 w-2 h-2 border-r border-b border-green-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {/* Submit Button */}
      <div className="relative group">
        <div className="absolute -inset-2 bg-gradient-to-r from-green-500/30 to-emerald-500/30 rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
        <button
          type="submit"
          disabled={isSubmitting}
          className="relative w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 disabled:from-gray-600 disabled:to-gray-700 text-black font-mono font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/40 transform hover:scale-[1.02] disabled:transform-none disabled:hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-400/50"
        >
          <span className="flex items-center justify-center">
            {isSubmitting ? (
              <>
                <svg className="w-5 h-5 mr-3 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                ENCRYPTING MESSAGE...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                SEND MESSAGE
              </>
            )}
          </span>
        </button>
      </div>

      {/* Footer Notice */}
      <div className="bg-black/30 rounded-xl p-4 border border-green-500/20 backdrop-blur-sm">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <svg className="w-5 h-5 text-green-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-300 font-mono leading-relaxed">
              <span className="text-green-300 font-semibold">Security Notice:</span> All messages are encrypted and transmitted securely. 
              We typically respond within 24 hours. For urgent matters, please use our Discord channel.
            </p>
          </div>
        </div>
      </div>
    </form>
  )
}