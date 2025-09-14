'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ShieldCheckIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  GlobeAltIcon,
  LockClosedIcon,
  CpuChipIcon
} from '@heroicons/react/24/outline'

const navigation = {
  main: [
    { name: 'Home', href: '/' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'CTF Events', href: '/ctf' },
    { name: 'Workshops', href: '/workshops' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ],
  categories: [
    { name: 'Web Security', href: '/blogs/category/web-security' },
    { name: 'Network Security', href: '/blogs/category/network-security' },
    { name: 'Malware Analysis', href: '/blogs/category/malware-analysis' },
    { name: 'Forensics', href: '/blogs/category/forensics' },
    { name: 'Cryptography', href: '/blogs/category/cryptography' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Code of Conduct', href: '/code-of-conduct' },
    { name: 'Responsible Disclosure', href: '/responsible-disclosure' },
  ],
  social: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/share/1NbfHboNJB/',
      icon: (props: any) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/vuln_hat?igsh=MXUycTg1eGd5MmF5Zg==',
      icon: (props: any) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M12.017 0C8.396 0 7.929.01 7.673.048 7.417.085 7.274.127 7.137.225 6.68.525 6.297.904 6.017 1.36 5.68 1.85 5.67 2.207 5.67 5.778v12.444c0 3.571.01 3.928.347 4.418.28.456.663.835 1.12 1.135.137.098.28.14.536.177.256.038.723.048 4.344.048s4.088-.01 4.344-.048c.256-.037.399-.079.536-.177.457-.3.84-.679 1.12-1.135.337-.49.347-.847.347-4.418V5.778c0-3.571-.01-3.928-.347-4.418C17.737.904 17.354.525 16.897.225 16.76.127 16.617.085 16.361.048 16.105.01 15.638 0 12.017 0zm0 2.16c3.573 0 3.993.014 5.402.075 1.304.06 2.013.271 2.484.45.625.243 1.071.533 1.541 1.003.47.47.76.916 1.003 1.54.179.472.391 1.181.45 2.485.061 1.409.075 1.829.075 5.402s-.014 3.993-.075 5.402c-.059 1.304-.271 2.013-.45 2.485-.243.624-.533 1.07-1.003 1.54-.47.47-.916.76-1.541 1.003-.471.179-1.18.391-2.484.45-1.409.061-1.829.075-5.402.075s-3.993-.014-5.402-.075c-1.304-.059-2.013-.271-2.484-.45-.625-.243-1.071-.533-1.541-1.003-.47-.47-.76-.916-1.003-1.54-.179-.472-.391-1.181-.45-2.485C2.175 15.993 2.161 15.573 2.161 12s.014-3.993.075-5.402c.059-1.304.271-2.013.45-2.484.243-.625.533-1.071 1.003-1.541.47-.47.916-.76 1.541-1.003.471-.179 1.18-.391 2.484-.45C8.024 2.175 8.444 2.161 12.017 2.161zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162s2.757 6.162 6.162 6.162 6.162-2.76 6.162-6.162-2.757-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/alpha-networks-co/',
      icon: (props: any) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@vuln.hat?_t=ZS-8zhHtYVc2ss&_r=1',
      icon: (props: any) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
        </svg>
      ),
    },
  ],
}

export function Footer() {
  return (
    <footer className="relative bg-black overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/footer.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/70" />
        {/* Gradient overlay for cybersecurity effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Animated cyber grid overlay */}
      <div className="absolute inset-0 opacity-10">
        <motion.div 
          className="absolute inset-0" 
          animate={{
            backgroundPosition: ['0px 0px', '40px 40px', '0px 0px']
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ 
            backgroundImage: `linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} 
        />
      </div>

      {/* Floating security particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute"
            style={{
              left: `${(i * 7) % 100}%`,
              top: `${(i * 13) % 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              rotate: [0, 360],
              scale: [0.5, 1, 0.5],
              opacity: [0.1, 0.5, 0.1]
            }}
            transition={{
              duration: 8 + i * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8
            }}
          >
            <div className={`w-2 h-2 rounded-full ${
              i % 4 === 0 ? 'bg-cyan-400/60' :
              i % 4 === 1 ? 'bg-green-400/60' :
              i % 4 === 2 ? 'bg-purple-400/60' :
              'bg-blue-400/60'
            } shadow-lg`} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <motion.div 
          className="xl:grid xl:grid-cols-3 xl:gap-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          {/* Brand Section */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Logo with holographic effect */}
            <motion.div 
              className="group relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="absolute -inset-2 rounded-2xl border border-cyan-400/30 opacity-0 group-hover:opacity-100"
                animate={{ 
                  rotate: [0, 360],
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" }
                }}
              />
              
              <div className="relative flex items-center space-x-3 bg-black/50 backdrop-blur-sm rounded-2xl p-4 border border-cyan-500/20">
                <motion.div
                  animate={{
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <ShieldCheckIcon className="h-10 w-10 text-cyan-400" />
                </motion.div>
                <div>
                  <span className="text-2xl font-bold font-mono bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                    VulnHat
                  </span>
                  <div className="text-xs text-cyan-400/70 font-mono tracking-wider">
                    SECURE • LEARN • DEFEND
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p 
              className="text-gray-200 leading-7 text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Sri Lanka's <span className="text-cyan-400 font-semibold">premier cybersecurity community</span> and 
              CTF platform. Building the next generation of ethical hackers and security professionals.
            </motion.p>

            {/* Social Links */}
            <motion.div 
              className="flex space-x-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              {navigation.social.map((item, i) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="group relative"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div 
                    className="absolute -inset-2 rounded-full bg-gradient-to-r from-cyan-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 blur-lg"
                    animate={{
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.2
                    }}
                  />
                  <div className="relative bg-black/60 backdrop-blur-sm rounded-full p-3 border border-cyan-500/30 group-hover:border-cyan-400/60 transition-all duration-300">
                    <item.icon className="h-6 w-6 text-gray-300 group-hover:text-cyan-400 transition-colors duration-300" />
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Modern Navigation & Contact Section */}
          <div className="mt-16 xl:col-span-2 xl:mt-0">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              {/* Navigation Links */}
              <motion.div 
                className="group relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="absolute -inset-3 rounded-2xl border border-cyan-400/30 opacity-0 group-hover:opacity-100"
                  animate={{ 
                    rotate: [0, 360],
                  }}
                  transition={{ 
                    rotate: { duration: 25, repeat: Infinity, ease: "linear" }
                  }}
                />
                
                <div className="relative bg-black/40 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-8 group-hover:border-cyan-400/60 transition-all duration-700">
                  
                  {/* Scan lines effect */}
                  <motion.div 
                    className="absolute inset-0 opacity-20"
                    animate={{
                      backgroundPosition: ['0px 0px', '0px 100px']
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      background: `repeating-linear-gradient(
                        0deg,
                        transparent,
                        transparent 2px,
                        rgba(6, 182, 212, 0.1) 2px,
                        rgba(6, 182, 212, 0.1) 4px
                      )`
                    }}
                  />

                  {/* Corner HUD elements */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-cyan-400/60" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-cyan-400/60" />
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-cyan-400/60" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-cyan-400/60" />

                  <div className="relative z-10">
                    <h3 className="text-xl font-bold font-mono text-cyan-300 mb-8 flex items-center">
                      <motion.div
                        animate={{
                          rotate: [0, 360]
                        }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      >
                        <GlobeAltIcon className="h-6 w-6 mr-3" />
                      </motion.div>
                      Navigation
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {navigation.main.map((item, i) => (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <Link
                            href={item.href}
                            className="group/link flex items-center text-gray-300 hover:text-cyan-400 transition-all duration-300 p-2 rounded-lg hover:bg-cyan-500/10"
                          >
                            <motion.div 
                              className="w-2 h-2 bg-cyan-400/60 rounded-full mr-3 opacity-0 group-hover/link:opacity-100"
                              animate={{
                                scale: [1, 1.5, 1]
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            />
                            <span className="font-mono text-sm">{item.name}</span>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Information */}
              <motion.div 
                className="group relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="absolute -inset-3 rounded-2xl border border-green-400/30 opacity-0 group-hover:opacity-100"
                  animate={{ 
                    rotate: [360, 0],
                  }}
                  transition={{ 
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" }
                  }}
                />
                
                <div className="relative bg-black/40 backdrop-blur-2xl border border-green-500/30 rounded-2xl p-8 group-hover:border-green-400/60 transition-all duration-700">
                  
                  {/* Scan lines effect */}
                  <motion.div 
                    className="absolute inset-0 opacity-20"
                    animate={{
                      backgroundPosition: ['0px 0px', '0px -100px']
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      background: `repeating-linear-gradient(
                        0deg,
                        transparent,
                        transparent 2px,
                        rgba(34, 197, 94, 0.1) 2px,
                        rgba(34, 197, 94, 0.1) 4px
                      )`
                    }}
                  />

                  {/* Corner HUD elements */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-green-400/60" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-green-400/60" />
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-green-400/60" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-green-400/60" />

                  <div className="relative z-10">
                    <h3 className="text-xl font-bold font-mono text-green-300 mb-8 flex items-center">
                      <motion.div
                        animate={{
                          rotate: [0, 10, -10, 0]
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <EnvelopeIcon className="h-6 w-6 mr-3" />
                      </motion.div>
                      Contact Us
                    </h3>
                    
                    <div className="space-y-6">
                      {[
                        { icon: EnvelopeIcon, text: "info@vulnhat.com", label: "Email", color: "cyan" },
                        { icon: MapPinIcon, text: "No 06/31 Nadun Uyana, Halpe, Mirigama", label: "Location", color: "green" },
                        { icon: PhoneIcon, text: "+94 77 261 3547", label: "Phone", color: "purple" }
                      ].map((item, i) => (
                        <motion.div 
                          key={item.text}
                          className="group/contact relative"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <div className={`flex items-start space-x-4 p-3 rounded-xl hover:bg-${item.color}-500/10 transition-all duration-300`}>
                            <motion.div
                              className={`flex-shrink-0 w-10 h-10 bg-${item.color}-500/20 rounded-full flex items-center justify-center`}
                              animate={{
                                rotate: [0, 10, -10, 0]
                              }}
                              transition={{
                                duration: 3 + i,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            >
                              <item.icon className={`h-5 w-5 text-${item.color}-400`} />
                            </motion.div>
                            <div>
                              <div className={`text-${item.color}-300 font-mono text-xs font-semibold uppercase tracking-wider mb-1`}>
                                {item.label}
                              </div>
                              <div className="text-gray-300 font-mono text-sm">
                                {item.text}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Modern Footer Bottom */}
        <motion.div 
          className="mt-16 border-t border-cyan-500/20 pt-8 sm:mt-20 lg:mt-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="group relative"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="absolute -inset-3 rounded-2xl border border-purple-400/20 opacity-0 group-hover:opacity-100"
              animate={{ 
                rotate: [0, 360],
              }}
              transition={{ 
                rotate: { duration: 30, repeat: Infinity, ease: "linear" }
              }}
            />
            
            <div className="relative bg-black/50 backdrop-blur-2xl rounded-2xl p-8 border border-purple-500/30 group-hover:border-purple-400/60 transition-all duration-700">
              
              {/* Scan lines effect */}
              <motion.div 
                className="absolute inset-0 opacity-15"
                animate={{
                  backgroundPosition: ['0px 0px', '0px 120px']
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  background: `repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 3px,
                    rgba(168, 85, 247, 0.1) 3px,
                    rgba(168, 85, 247, 0.1) 6px
                  )`
                }}
              />

              {/* Corner HUD elements */}
              <div className="absolute top-3 left-3 w-5 h-5 border-l-2 border-t-2 border-purple-400/60" />
              <div className="absolute top-3 right-3 w-5 h-5 border-r-2 border-t-2 border-purple-400/60" />
              <div className="absolute bottom-3 left-3 w-5 h-5 border-l-2 border-b-2 border-purple-400/60" />
              <div className="absolute bottom-3 right-3 w-5 h-5 border-r-2 border-b-2 border-purple-400/60" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                {/* Copyright */}
                <motion.div 
                  className="text-center lg:text-left"
                  animate={{
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="flex items-center justify-center lg:justify-start mb-2">
                    <motion.div
                      animate={{
                        rotate: [0, 360]
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    >
                      <LockClosedIcon className="h-5 w-5 mr-2 text-green-400" />
                    </motion.div>
                    <span className="text-gray-300 font-mono text-sm">
                      © 2025 VulnHat. All rights reserved.
                    </span>
                  </div>
                </motion.div>

                {/* Developer Credit */}
                <motion.div 
                  className="text-center"
                  animate={{
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                >
                  <div className="flex items-center justify-center mb-2">
                    <motion.div
                      animate={{
                        rotate: [0, 10, -10, 0]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <CpuChipIcon className="h-5 w-5 mr-2 text-cyan-400" />
                    </motion.div>
                    <span className="text-gray-300 font-mono text-sm">
                      Developed & Designed by{' '}
                      <span className="text-cyan-400 font-semibold">Lakshitha Perera</span>
                    </span>
                  </div>
                </motion.div>

                {/* Community Message */}
                <motion.div 
                  className="text-center lg:text-right"
                  animate={{
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                  }}
                >
                  <div className="flex items-center justify-center lg:justify-end">
                    <span className="text-gray-300 font-mono text-sm mr-2">
                      Built with
                    </span>
                    <motion.span 
                      className="text-red-400 text-lg"
                      animate={{
                        scale: [1, 1.3, 1]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      ❤️
                    </motion.span>
                    <span className="text-gray-300 font-mono text-sm ml-2">
                      for Sri Lankan cybersecurity
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}