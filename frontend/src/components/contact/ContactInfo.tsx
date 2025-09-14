'use client'

import { motion } from 'framer-motion'
import { 
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

export function ContactInfo() {
  const contactItems = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Email',
      primary: 'info@vulnhat.com',
      secondary: 'Send us an email anytime',
      color: 'blue',
      href: 'mailto:info@vulnhat.com'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Location',
      primary: 'No 06/31 Nadun Uyana, Halpe',
      secondary: 'Mirigama, Sri Lanka',
      color: 'cyan'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: 'Phone',
      primary: '+94 77 261 3547',
      secondary: 'Available during business hours',
      color: 'green',
      href: 'tel:+94772613547'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Office Hours',
      primary: 'Mon - Fri, 9:00 AM - 5:00 PM',
      secondary: 'Sri Lanka Standard Time (UTC+5:30)',
      color: 'purple'
    }
  ]

  const socialLinks = [
    {
      name: 'Facebook',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      href: 'https://www.facebook.com/share/1NbfHboNJB/',
      color: 'from-blue-600 to-blue-800'
    },
    {
      name: 'Instagram',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C8.396 0 7.929.01 7.673.048 7.417.085 7.274.127 7.137.225 6.68.525 6.297.904 6.017 1.36 5.68 1.85 5.67 2.207 5.67 5.778v12.444c0 3.571.01 3.928.347 4.418.28.456.663.835 1.12 1.135.137.098.28.14.536.177.256.038.723.048 4.344.048s4.088-.01 4.344-.048c.256-.037.399-.079.536-.177.457-.3.84-.679 1.12-1.135.337-.49.347-.847.347-4.418V5.778c0-3.571-.01-3.928-.347-4.418C17.737.904 17.354.525 16.897.225 16.76.127 16.617.085 16.361.048 16.105.01 15.638 0 12.017 0zm0 2.16c3.573 0 3.993.014 5.402.075 1.304.06 2.013.271 2.484.45.625.243 1.071.533 1.541 1.003.47.47.76.916 1.003 1.54.179.472.391 1.181.45 2.485.061 1.409.075 1.829.075 5.402s-.014 3.993-.075 5.402c-.059 1.304-.271 2.013-.45 2.485-.243.624-.533 1.07-1.003 1.54-.47.47-.916.76-1.541 1.003-.471.179-1.18.391-2.484.45-1.409.061-1.829.075-5.402.075s-3.993-.014-5.402-.075c-1.304-.059-2.013-.271-2.484-.45-.625-.243-1.071-.533-1.541-1.003-.47-.47-.76-.916-1.003-1.54-.179-.472-.391-1.181-.45-2.485C2.175 15.993 2.161 15.573 2.161 12s.014-3.993.075-5.402c.059-1.304.271-2.013.45-2.484.243-.625.533-1.071 1.003-1.541.47-.47.916-.76 1.541-1.003.471-.179 1.18-.391 2.484-.45C8.024 2.175 8.444 2.161 12.017 2.161zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162s2.757 6.162 6.162 6.162 6.162-2.76 6.162-6.162-2.757-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      href: 'https://www.instagram.com/vuln_hat?igsh=MXUycTg1eGd5MmF5Zg==',
      color: 'from-pink-500 to-purple-600'
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      href: 'https://www.linkedin.com/company/alpha-networks-co/',
      color: 'from-blue-600 to-blue-800'
    },
    {
      name: 'TikTok',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
        </svg>
      ),
      href: 'https://www.tiktok.com/@vuln.hat?_t=ZS-8zhHtYVc2ss&_r=1',
      color: 'from-gray-800 to-black'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Contact Information Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center rounded-full bg-blue-500/20 px-6 py-3 text-sm font-semibold text-blue-300 backdrop-blur-sm mb-4 border border-blue-500/40">
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-mono tracking-wider">CONTACT INFO</span>
        </div>
        <h3 className="text-2xl font-bold text-white font-mono tracking-wider">GET IN TOUCH</h3>
      </div>

      {/* Contact Items */}
      <div className="space-y-6">
        {contactItems.map((item, index) => (
          <div key={index} className="group relative">
            <div className={`absolute -inset-1 bg-gradient-to-r from-${item.color}-500/20 to-${item.color}-600/20 rounded-2xl blur opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />
            <div className={`relative bg-gradient-to-r from-${item.color}-500/5 to-${item.color}-600/5 backdrop-blur-sm border border-${item.color}-500/30 rounded-xl p-6 group-hover:border-${item.color}-400/60 transition-colors duration-300`}>
              {/* Corner indicators */}
              <div className={`absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-${item.color}-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className={`absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-${item.color}-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-${item.color}-500/25`}>
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-lg font-bold text-${item.color}-300 mb-2 font-mono tracking-wider`}>
                    {item.title}
                  </h4>
                  {item.href ? (
                    <a 
                      href={item.href}
                      className={`text-white font-mono font-semibold hover:text-${item.color}-300 transition-colors duration-200 block mb-1`}
                    >
                      {item.primary}
                    </a>
                  ) : (
                    <p className="text-white font-mono font-semibold mb-1">
                      {item.primary}
                    </p>
                  )}
                  <p className="text-gray-400 text-sm font-mono leading-relaxed">
                    {item.secondary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Social Media Section */}
      <div className="pt-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center rounded-full bg-purple-500/20 px-6 py-3 text-sm font-semibold text-purple-300 backdrop-blur-sm border border-purple-500/40">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="font-mono tracking-wider">JOIN COMMUNITY</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
          <h4 className="text-lg font-bold text-purple-300 mb-4 text-center font-mono tracking-wider">
            CONNECT WITH US
          </h4>
          <p className="text-gray-300 text-sm mb-6 text-center font-mono leading-relaxed">
            Connect with us on social media for the latest updates, discussions, and community events.
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className={`group relative bg-gradient-to-r ${social.color} p-4 rounded-xl text-white font-mono font-bold text-center transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl transform`}
              >
                <div className="flex items-center justify-center space-x-3">
                  {social.icon}
                  <span className="text-sm">{social.name}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Security Notice */}
      <div className="bg-black/40 rounded-xl p-4 border border-green-500/20 backdrop-blur-sm">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <svg className="w-5 h-5 text-green-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div>
            <h5 className="text-sm font-bold text-green-300 mb-1 font-mono">SECURE COMMUNICATIONS</h5>
            <p className="text-sm text-gray-300 font-mono leading-relaxed">
              All communications are secured and encrypted. Your privacy and data security are our top priorities.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}