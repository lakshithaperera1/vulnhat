'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { motion, AnimatePresence } from 'framer-motion'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Blogs', href: '/blogs' },
  { name: 'CTF Events', href: '/ctf-events' },
  { name: 'Workshops', href: '/workshops' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header 
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          scrolled 
            ? 'bg-black/90 backdrop-blur-2xl shadow-2xl shadow-cyan-500/25 border-b-2 border-cyan-400/30' 
            : 'bg-black/80 backdrop-blur-xl'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Professional cybersecurity canvas background */}
        <div className="absolute inset-0">
          {/* Base gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/95 via-gray-950/95 to-black/95" />
          
          {/* Subtle mesh pattern */}
          <motion.div 
            className="absolute inset-0 opacity-10"
            animate={{
              backgroundPosition: ['0px 0px', '20px 20px', '0px 0px']
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ 
              backgroundImage: `linear-gradient(rgba(6,182,212,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.15) 1px, transparent 1px)`,
              backgroundSize: '20px 20px'
            }} 
          />
          
          {/* Security shield pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
              <defs>
                <pattern id="shield-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M10 2 L16 6 L16 14 L10 18 L4 14 L4 6 Z" fill="none" stroke="rgba(6,182,212,0.1)" strokeWidth="0.5"/>
                  <circle cx="10" cy="10" r="2" fill="rgba(6,182,212,0.05)"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#shield-pattern)" />
            </svg>
          </div>
        </div>
        
        {/* Clean bottom border */}
        <motion.div 
          className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
          animate={{
            opacity: scrolled ? 1 : 0.3,
            scaleX: scrolled ? 1 : 0.5
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />

        {/* Subtle data flow indicator */}
        <motion.div 
          className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-cyan-400/20 via-transparent to-cyan-400/20"
          animate={{
            x: ['-100%', '100%']
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop"
          }}
        />

        <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8" aria-label="Global">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Link href="/" className="group flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg blur-md opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
                <Image
                  src="/logo.png"
                  alt="VulnHat Logo"
                  width={48}
                  height={48}
                  className="relative h-12 w-auto transition-all duration-300 group-hover:scale-110 filter brightness-110"
                  priority
                />
              </div>
              <span className="hidden sm:block text-xl font-bold tracking-wider bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent font-mono">
                VULNHAT
              </span>
            </Link>
          </motion.div>

          {/* Desktop navigation - Centered */}
          <div className="hidden lg:flex lg:items-center lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
            <div className="flex items-center space-x-2 bg-gray-800/60 backdrop-blur-sm rounded-2xl px-4 py-2 border border-cyan-500/20 shadow-lg shadow-cyan-500/5">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                >
                  <Link
                    href={item.href}
                    className={`relative px-4 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 rounded-xl font-mono ${
                      pathname === item.href
                        ? 'text-cyan-200 bg-gradient-to-r from-cyan-600 to-blue-600 shadow-lg shadow-cyan-500/25'
                        : 'text-gray-300 hover:text-cyan-200 hover:bg-gray-700/50 hover:shadow-md'
                    }`}
                  >
                    <span className="relative z-10">{item.name}</span>
                    {pathname === item.href && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/25"
                        layoutId="activeTab"
                        initial={false}
                        transition={{ type: "spring", bounce: 0.15, duration: 0.7 }}
                        style={{ zIndex: 0 }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            {/* CTA Button - Desktop */}
            <motion.div 
              className="hidden lg:block"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Link
                href="/contact"
                className="relative group inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold tracking-wide text-gray-900 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-xl shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/40 hover:scale-105 font-mono"
              >
                <span className="relative z-10 font-bold">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-blue-300 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </motion.div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <motion.button
                type="button"
                className="inline-flex items-center justify-center rounded-xl p-2.5 text-cyan-200 bg-gray-800/60 backdrop-blur-sm hover:bg-gray-700/80 hover:text-cyan-100 transition-all duration-200 shadow-sm border border-cyan-500/20"
                onClick={() => setMobileMenuOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="sr-only">Open main menu</span>
                <Bars3Icon className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Spacer to prevent content from going under fixed navbar */}
      <div className="h-16 lg:h-20" />

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden"
          >
            <div className="fixed inset-0 z-50" />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900/95 backdrop-blur-xl px-6 py-6 sm:max-w-sm border-l border-cyan-500/20 shadow-2xl shadow-cyan-500/10"
            >
              <div className="flex items-center justify-between">
                <Link href="/" className="-m-1.5 p-1.5 group" onClick={() => setMobileMenuOpen(false)}>
                  <span className="sr-only">VulnHat</span>
                  <Image
                    src="/logo.png"
                    alt="VulnHat Logo"
                    width={40}
                    height={40}
                    className="h-10 w-auto transition-transform duration-200 group-hover:scale-105"
                  />
                </Link>
                <motion.button
                  type="button"
                  className="-m-2.5 rounded-xl p-2.5 text-cyan-200 hover:bg-gray-800 hover:text-cyan-100 transition-colors duration-200 border border-cyan-500/20"
                  onClick={() => setMobileMenuOpen(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="sr-only">Close menu</span>
                  <XMarkIcon className="h-6 w-6" />
                </motion.button>
              </div>
              
              <div className="mt-8 flow-root">
                <div className="-my-6 divide-y divide-gray-500/10 dark:divide-gray-400/10">
                  <div className="space-y-2 py-6">
                    {navigation.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <Link
                          href={item.href}
                          className={`-mx-3 block rounded-xl px-4 py-3 text-base font-semibold font-mono tracking-wide transition-all duration-200 ${
                            pathname === item.href
                              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/25'
                              : 'text-gray-300 hover:text-cyan-200 hover:bg-gray-800/80 border border-transparent hover:border-cyan-500/20'
                          }`}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                  <div className="py-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 }}
                    >
                      <Link
                        href="/contact"
                        className="group -mx-3 block rounded-xl px-3 py-2.5 text-base font-semibold text-center font-mono tracking-wide text-gray-900 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl shadow-cyan-500/25"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Get Started
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}