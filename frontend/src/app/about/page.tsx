import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { 
  ShieldCheckIcon, 
  UserGroupIcon,
  AcademicCapIcon,
  TrophyIcon,
  HeartIcon,
  StarIcon
} from '@heroicons/react/24/outline'

export const metadata: Metadata = {
  title: 'About Us | VulnHat',
  description: 'Learn about VulnHat, Sri Lanka\'s premier cybersecurity community dedicated to building the next generation of ethical hackers.',
}

const stats = [
  { label: 'Community Members', value: '500+' },
  { label: 'CTF Events', value: '25+' },
  { label: 'Workshops Conducted', value: '15+' },
  { label: 'Industry Partners', value: '10+' },
]

const values = [
  {
    icon: ShieldCheckIcon,
    title: 'Security First',
    description: 'We prioritize ethical hacking and responsible disclosure in all our activities.'
  },
  {
    icon: UserGroupIcon,
    title: 'Community Driven',
    description: 'Built by the community, for the community. Everyone has a voice and can contribute.'
  },
  {
    icon: AcademicCapIcon,
    title: 'Learning Focused',
    description: 'We believe in continuous learning and knowledge sharing among peers.'
  },
  {
    icon: HeartIcon,
    title: 'Inclusive Environment',
    description: 'We welcome everyone regardless of their background or skill level.'
  }
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(168,85,247,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(59,130,246,0.12)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_70%,rgba(236,72,153,0.10)_0%,transparent_70%)]" />
      </div>

      {/* Animated Tech Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: `linear-gradient(rgba(168,85,247,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} 
        />
      </div>

      {/* Hero Section */}
      <div className="relative z-10 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center relative">
            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <div
                  key={`hero-particle-${i}`}
                  className="absolute w-2 h-2 bg-purple-400/30 rounded-full animate-bounce"
                  style={{
                    left: `${15 + i * 15}%`,
                    top: `${10 + (i % 3) * 30}%`,
                    animationDelay: `${i * 0.6}s`,
                    animationDuration: '4s'
                  }}
                />
              ))}
            </div>

            {/* Main Badge */}
            <div className="inline-flex items-center rounded-full bg-purple-500/20 px-8 py-4 text-sm font-semibold text-purple-300 backdrop-blur-sm mb-8 border-2 border-purple-500/40 shadow-xl shadow-purple-500/20 relative">
              <svg className="w-5 h-5 mr-3 animate-pulse text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-mono tracking-wider">ELITE SECURITY COMMUNITY</span>
              <div className="absolute -right-1 -top-1 w-3 h-3 bg-purple-400 rounded-full animate-ping" />
            </div>

            {/* Title */}
            <h1 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">
              <span className="block text-white font-mono">ABOUT</span>
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent font-mono">
                VULNHAT
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              We are <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-semibold">Sri Lanka's premier cybersecurity community</span>, 
              dedicated to building the next generation of ethical hackers and security professionals.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              {/* Holographic border effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-3xl blur-sm opacity-75" />
              <div className="relative bg-black/60 backdrop-blur-2xl border border-purple-500/30 rounded-2xl p-8">
                <h2 className="text-3xl font-bold text-white mb-6 font-mono tracking-wider">
                  OUR MISSION
                </h2>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  VulnHat was founded with a simple yet powerful mission: to <span className="text-purple-300 font-semibold">democratize 
                  cybersecurity education</span> in Sri Lanka and build a thriving community of 
                  ethical hackers and security professionals.
                </p>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  We believe that cybersecurity knowledge should be accessible to everyone, 
                  regardless of their background or economic status. Through our free events, 
                  workshops, and community support, we're breaking down barriers and creating 
                  opportunities for the <span className="text-pink-300 font-semibold">next generation of cyber defenders</span>.
                </p>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div key={stat.label} className="text-center bg-black/30 rounded-xl p-4 border border-purple-500/20">
                      <div className="text-3xl font-black text-purple-300 mb-2 font-mono">
                        {stat.value}
                      </div>
                      <div className="text-gray-400 text-sm font-mono tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="relative">
              {/* Why VulnHat Card */}
              <div className="relative bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-2xl border border-purple-500/40 rounded-2xl p-8">
                {/* Corner HUD elements */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-purple-400/60" />
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-purple-400/60" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-purple-400/60" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-purple-400/60" />
                
                <h3 className="text-2xl font-bold mb-6 text-white font-mono tracking-wider">WHY VULNHAT?</h3>
                <ul className="space-y-4">
                  {[
                    "Community-driven learning approach",
                    "Hands-on practical experience", 
                    "Industry expert mentorship",
                    "Career development support"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start group">
                      <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center mr-4 mt-0.5">
                        <StarIcon className="h-4 w-4 text-black" />
                      </div>
                      <span className="text-gray-300 font-mono group-hover:text-white transition-colors duration-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center rounded-full bg-cyan-500/20 px-6 py-3 text-sm font-semibold text-cyan-300 backdrop-blur-sm mb-8 border border-cyan-500/40 shadow-lg shadow-cyan-500/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="font-mono tracking-wider">CORE VALUES</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-6 font-mono tracking-wider">
              OUR PRINCIPLES
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              These <span className="text-cyan-300 font-semibold">fundamental values</span> guide everything we do and 
              shape our community culture.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group relative bg-black/40 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-400/60 transition-all duration-500"
              >
                {/* Holographic outer ring */}
                <div className="absolute -inset-1 rounded-2xl border border-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Corner HUD elements */}
                <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-cyan-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 text-center">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="h-8 w-8 text-black" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-4 font-mono tracking-wider group-hover:text-cyan-300 transition-colors duration-300">
                    {value.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed font-mono text-sm">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="relative z-10 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-black/40 backdrop-blur-2xl border border-yellow-500/30 rounded-3xl p-12">
            {/* Scan lines effect */}
            <div className="absolute inset-0 opacity-10 rounded-3xl overflow-hidden">
              <div 
                className="absolute inset-0"
                style={{
                  background: `repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 3px,
                    rgba(234, 179, 8, 0.1) 3px,
                    rgba(234, 179, 8, 0.1) 6px
                  )`
                }}
              />
            </div>

            <div className="relative z-10">
              <div className="text-center mb-12">
                <div className="inline-flex items-center rounded-full bg-yellow-500/20 px-6 py-3 text-sm font-semibold text-yellow-300 backdrop-blur-sm mb-8 border border-yellow-500/40 shadow-lg shadow-yellow-500/10">
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span className="font-mono tracking-wider">ORIGIN STORY</span>
                </div>
                <h2 className="text-4xl font-bold text-white mb-6 font-mono tracking-wider">
                  OUR JOURNEY
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed">
                  How a small group of cybersecurity enthusiasts grew into <span className="text-yellow-300 font-semibold">Sri Lanka's 
                  largest security community</span>.
                </p>
              </div>

              <div className="space-y-8 text-lg text-gray-300 leading-relaxed">
                <p className="font-mono">
                  At <span className="text-yellow-300 font-semibold">VULN HAT</span>, curiosity has always been our compass. What started as a passion for 
                  exploring vulnerabilities and learning about security quickly grew into a mission: to build a space 
                  where cybersecurity enthusiasts can learn, train, and thrive. <span className="text-yellow-400">🔥</span>
                </p>
                
                <p className="font-mono">
                  From day one, our vision has been simple—make cybersecurity education <span className="text-yellow-300 font-semibold">accessible, practical, and engaging</span>. 
                  We knew the best way to learn wasn't just through books or lectures, but through hands-on challenges, 
                  real-world simulations, and a community that shares the same fire.
                </p>
                
                <p className="font-mono">
                  That's how our <span className="text-yellow-300 font-semibold">CTF platform</span> was born—an environment where learners of all levels can practice safely, 
                  experiment boldly, and gain real-world skills. Along the way, we expanded into workshops, training sessions, 
                  competitions, and awareness programs, helping individuals transform <span className="text-yellow-300 font-semibold">curiosity into expertise</span>. <span className="text-yellow-400">🚀</span>
                </p>

                <p className="font-mono">
                  Today, <span className="text-yellow-300 font-semibold">VULN HAT stands as more than just a platform—it's a movement</span>. A community where 
                  aspiring cyber warriors come together to solve, to learn, and to defend. And our journey is only just beginning.
                </p>

                <div className="text-center mt-8">
                  <p className="font-mono text-xl text-yellow-300 font-semibold">
                    Because when curiosity meets cybersecurity, the possibilities are endless. <span className="text-yellow-400">💡🔐</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center rounded-full bg-blue-500/20 px-6 py-3 text-sm font-semibold text-blue-300 backdrop-blur-sm mb-8 border border-blue-500/40 shadow-lg shadow-blue-500/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="font-mono tracking-wider">ELITE LEADERSHIP</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-6 font-mono tracking-wider">
              OUR TEAM
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Meet the <span className="text-blue-300 font-semibold">cybersecurity experts</span> leading VulnHat's mission to 
              build Sri Lanka's next generation of ethical hackers.
            </p>
          </div>

          {/* Senior Mentor Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <div className="inline-flex items-center rounded-full bg-gradient-to-r from-red-500/20 to-orange-500/20 px-8 py-4 text-sm font-semibold text-red-300 backdrop-blur-sm mb-6 border border-red-500/40 shadow-2xl shadow-red-500/20">
                <svg className="w-6 h-6 mr-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
                <span className="font-mono tracking-wider text-lg">SENIOR MENTOR</span>
                <div className="absolute -right-2 -top-2 w-4 h-4 bg-red-400 rounded-full animate-ping" />
              </div>
              <h3 className="text-3xl font-bold text-white font-mono tracking-wider">ELITE GUIDANCE</h3>
            </div>

            <div className="relative group">
              {/* Animated outer glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-red-600/30 via-orange-600/20 to-red-600/30 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 animate-pulse transition-opacity duration-700" />
              
              <div className="relative bg-gradient-to-br from-red-500/10 via-black/80 to-orange-500/10 backdrop-blur-3xl border-2 border-red-500/30 rounded-3xl overflow-hidden">
                {/* Scan lines effect */}
                <div className="absolute inset-0 opacity-5">
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: `repeating-linear-gradient(
                        0deg,
                        transparent,
                        transparent 2px,
                        rgba(239, 68, 68, 0.1) 2px,
                        rgba(239, 68, 68, 0.1) 4px
                      )`
                    }}
                  />
                </div>

                {/* Corner tech brackets */}
                <div className="absolute top-6 left-6 w-8 h-8 border-l-4 border-t-4 border-red-400/80 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-6 right-6 w-8 h-8 border-r-4 border-t-4 border-red-400/80 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-6 left-6 w-8 h-8 border-l-4 border-b-4 border-red-400/80 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-6 right-6 w-8 h-8 border-r-4 border-b-4 border-red-400/80 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
                    {/* Profile Image Column */}
                    <div className="lg:col-span-2 flex justify-center">
                      <div className="relative group/image">
                        {/* Multiple glow layers */}
                        <div className="absolute -inset-6 bg-gradient-to-r from-red-500/40 to-orange-500/40 rounded-full blur-3xl opacity-60 group-hover/image:opacity-100 transition-opacity duration-500" />
                        <div className="absolute -inset-4 bg-gradient-to-r from-red-400/30 to-orange-400/30 rounded-full blur-xl opacity-80 group-hover/image:opacity-100 transition-opacity duration-300" />
                        
                        {/* Image container */}
                        <div className="relative w-72 h-72 rounded-full overflow-hidden border-4 border-red-500/60 shadow-2xl shadow-red-500/50 group-hover/image:border-red-400/80 transition-all duration-500 group-hover/image:scale-105">
                          <Image
                            src="/T-M.png"
                            alt="Mr. Tharaka Mahabage"
                            fill
                            className="object-cover transition-transform duration-700 group-hover/image:scale-110"
                            sizes="320px"
                          />
                          {/* Overlay gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-red-900/20 via-transparent to-transparent" />
                        </div>
                        
                        {/* Floating indicators */}
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-full p-3 shadow-xl shadow-red-500/30">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    
                    {/* Content Column */}
                    <div className="lg:col-span-3 text-center lg:text-left space-y-8">
                      {/* Name and Title */}
                      <div className="space-y-4">
                        <h4 className="text-4xl lg:text-5xl font-black text-white font-mono tracking-wider">
                          MR. THARAKA MAHABAGE
                        </h4>
                        <div className="space-y-2">
                          <div className="inline-flex items-center bg-red-500/20 px-4 py-2 rounded-xl border border-red-500/40 backdrop-blur-sm">
                            <div className="w-2 h-2 bg-red-400 rounded-full mr-3 animate-pulse" />
                            <span className="text-red-300 font-mono font-semibold">Cyber Security Architect</span>
                          </div>
                          <div className="inline-flex items-center bg-orange-500/20 px-4 py-2 rounded-xl border border-orange-500/40 backdrop-blur-sm ml-2">
                            <div className="w-2 h-2 bg-orange-400 rounded-full mr-3 animate-pulse" />
                            <span className="text-orange-300 font-mono font-semibold">Director @ SL CERT</span>
                          </div>
                          <div className="inline-flex items-center bg-red-600/20 px-4 py-2 rounded-xl border border-red-600/40 backdrop-blur-sm">
                            <div className="w-2 h-2 bg-red-500 rounded-full mr-3 animate-pulse" />
                            <span className="text-red-200 font-mono font-semibold">Red Team Specialist</span>
                          </div>
                        </div>
                      </div>

                      {/* Expertise Grid */}
                      <div className="bg-black/30 rounded-2xl p-6 border border-red-500/20 backdrop-blur-sm">
                        <h5 className="text-xl font-bold text-red-300 mb-6 font-mono tracking-wider flex items-center">
                          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                          EXPERTISE & GUIDANCE
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            "Red Team Operations & Simulations",
                            "Security Design & Risk Management", 
                            "Incident Response & Forensics",
                            "Cybersecurity Strategy & Governance",
                            "System Testing & Weakness Checks",
                            "Awareness & Development"
                          ].map((expertise, idx) => (
                            <div key={idx} className="flex items-start group/item hover:bg-red-500/10 p-3 rounded-lg transition-colors duration-300">
                              <div className="flex-shrink-0 w-3 h-3 bg-gradient-to-r from-red-400 to-orange-400 rounded-full mt-1.5 mr-4 group-hover/item:scale-125 transition-transform duration-300" />
                              <span className="text-gray-300 font-mono text-sm group-hover/item:text-white transition-colors duration-300">{expertise}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Role & Impact */}
                      <div className="bg-gradient-to-r from-red-500/5 to-orange-500/5 rounded-2xl p-6 border border-red-500/20 space-y-4">
                        <div className="bg-black/30 rounded-xl p-4 border border-red-500/20">
                          <h6 className="text-red-300 font-mono font-bold text-sm mb-2 tracking-wider">ROLE AT VULNHAT</h6>
                          <p className="text-gray-300 font-mono text-sm leading-relaxed">
                            Guides and mentors the community with practical knowledge.
                          </p>
                        </div>
                        <div className="bg-black/30 rounded-xl p-4 border border-orange-500/20">
                          <h6 className="text-orange-300 font-mono font-bold text-sm mb-2 tracking-wider">IMPACT</h6>
                          <p className="text-gray-300 font-mono text-sm leading-relaxed">
                            Delivers <span className="text-red-300 font-semibold bg-red-500/20 px-2 py-1 rounded">world-class training</span> and 
                            <span className="text-orange-300 font-semibold bg-orange-500/20 px-2 py-1 rounded ml-1">hands-on skills</span> to the community.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chairman and Founder */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <div className="inline-flex items-center rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 px-8 py-4 text-sm font-semibold text-purple-300 backdrop-blur-sm mb-6 border border-purple-500/40 shadow-2xl shadow-purple-500/20">
                <svg className="w-6 h-6 mr-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                <span className="font-mono tracking-wider text-lg">CHAIRMAN & FOUNDER</span>
                <div className="absolute -right-2 -top-2 w-4 h-4 bg-purple-400 rounded-full animate-ping" />
              </div>
              <h3 className="text-3xl font-bold text-white font-mono tracking-wider">VISIONARY LEADER</h3>
            </div>

            <div className="relative group">
              {/* Animated outer glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/30 via-pink-600/20 to-purple-600/30 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 animate-pulse transition-opacity duration-700" />
              
              <div className="relative bg-gradient-to-br from-purple-500/10 via-black/80 to-pink-500/10 backdrop-blur-3xl border-2 border-purple-500/30 rounded-3xl overflow-hidden">
                {/* Scan lines effect */}
                <div className="absolute inset-0 opacity-5">
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: `repeating-linear-gradient(
                        0deg,
                        transparent,
                        transparent 2px,
                        rgba(168, 85, 247, 0.1) 2px,
                        rgba(168, 85, 247, 0.1) 4px
                      )`
                    }}
                  />
                </div>

                {/* Corner tech brackets */}
                <div className="absolute top-6 left-6 w-8 h-8 border-l-4 border-t-4 border-purple-400/80 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-6 right-6 w-8 h-8 border-r-4 border-t-4 border-purple-400/80 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-6 left-6 w-8 h-8 border-l-4 border-b-4 border-purple-400/80 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-6 right-6 w-8 h-8 border-r-4 border-b-4 border-purple-400/80 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
                    {/* Content Column */}
                    <div className="lg:col-span-3 text-center lg:text-left space-y-8">
                      {/* Name and Title */}
                      <div className="space-y-4">
                        <h4 className="text-4xl lg:text-5xl font-black text-white font-mono tracking-wider">
                          MS. SANJULA KAHANDAWA
                        </h4>
                        <div className="space-y-2">
                          <div className="inline-flex items-center bg-purple-500/20 px-4 py-2 rounded-xl border border-purple-500/40 backdrop-blur-sm">
                            <div className="w-2 h-2 bg-purple-400 rounded-full mr-3 animate-pulse" />
                            <span className="text-purple-300 font-mono font-semibold">BSc in Networking and Network Security</span>
                          </div>
                          <div className="inline-flex items-center bg-pink-500/20 px-4 py-2 rounded-xl border border-pink-500/40 backdrop-blur-sm ml-2">
                            <div className="w-2 h-2 bg-pink-400 rounded-full mr-3 animate-pulse" />
                            <span className="text-pink-300 font-mono font-semibold">CRT-ID | CAPT | CWSE</span>
                          </div>
                        </div>
                      </div>

                      {/* Leadership Vision */}
                      <div className="bg-black/30 rounded-2xl p-6 border border-purple-500/20 backdrop-blur-sm">
                        <h5 className="text-xl font-bold text-purple-300 mb-6 font-mono tracking-wider flex items-center">
                          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          LEADERSHIP VISION
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            "Community Building & Strategic Leadership",
                            "Cybersecurity Education Democratization",
                            "Network Security Architecture",
                            "Professional Development Mentorship",
                            "Industry Partnership Development",
                            "Educational Program Innovation"
                          ].map((vision, idx) => (
                            <div key={idx} className="flex items-start group/item hover:bg-purple-500/10 p-3 rounded-lg transition-colors duration-300">
                              <div className="flex-shrink-0 w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mt-1.5 mr-4 group-hover/item:scale-125 transition-transform duration-300" />
                              <span className="text-gray-300 font-mono text-sm group-hover/item:text-white transition-colors duration-300">{vision}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Description */}
                      <div className="bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-2xl p-6 border border-purple-500/20">
                        <p className="text-gray-300 font-mono leading-relaxed">
                          As the visionary founder of VulnHat, Ms. Kahandawa leads our mission to 
                          democratize cybersecurity education in Sri Lanka. Her expertise in network 
                          security and passion for community building has shaped VulnHat into the 
                          <span className="text-purple-300 font-semibold bg-purple-500/20 px-2 py-1 rounded"> premier cybersecurity community</span> it is today.
                        </p>
                      </div>
                    </div>

                    {/* Profile Image Column */}
                    <div className="lg:col-span-2 flex justify-center">
                      <div className="relative group/image">
                        {/* Multiple glow layers */}
                        <div className="absolute -inset-6 bg-gradient-to-r from-purple-500/40 to-pink-500/40 rounded-full blur-3xl opacity-60 group-hover/image:opacity-100 transition-opacity duration-500" />
                        <div className="absolute -inset-4 bg-gradient-to-r from-purple-400/30 to-pink-400/30 rounded-full blur-xl opacity-80 group-hover/image:opacity-100 transition-opacity duration-300" />
                        
                        {/* Image container */}
                        <div className="relative w-72 h-72 rounded-full overflow-hidden border-4 border-purple-500/60 shadow-2xl shadow-purple-500/50 group-hover/image:border-purple-400/80 transition-all duration-500 group-hover/image:scale-105">
                          <Image
                            src="/S-K.png"
                            alt="Ms. Sanjula Kahandawa"
                            fill
                            className="object-cover transition-transform duration-700 group-hover/image:scale-110"
                            sizes="320px"
                          />
                          {/* Overlay gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 via-transparent to-transparent" />
                        </div>
                        
                        {/* Floating indicators */}
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3 shadow-xl shadow-purple-500/30">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Board of Directors */}
          <div>
            <div className="text-center mb-16">
              <div className="inline-flex items-center rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-8 py-4 text-sm font-semibold text-cyan-300 backdrop-blur-sm mb-6 border border-cyan-500/40 shadow-2xl shadow-cyan-500/20">
                <svg className="w-6 h-6 mr-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="font-mono tracking-wider text-lg">BOARD OF DIRECTORS</span>
                <div className="absolute -right-2 -top-2 w-4 h-4 bg-cyan-400 rounded-full animate-ping" />
              </div>
              <h3 className="text-3xl font-bold text-white font-mono tracking-wider">EXECUTIVE LEADERSHIP</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {/* Lakshitha Perera */}
              <div className="group relative">
                {/* Multiple animated glow layers */}
                <div className="absolute -inset-6 bg-gradient-to-r from-cyan-600/30 via-blue-600/20 to-cyan-600/30 rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 animate-pulse transition-opacity duration-700" />
                <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-cyan-500/20 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative bg-gradient-to-br from-cyan-500/8 via-black/85 to-blue-500/8 backdrop-blur-3xl border-2 border-cyan-500/40 rounded-3xl overflow-hidden group-hover:border-cyan-400/80 transition-all duration-500 transform group-hover:scale-[1.02]">
                  {/* Enhanced scan lines effect */}
                  <div className="absolute inset-0 opacity-10">
                    <div 
                      className="absolute inset-0"
                      style={{
                        background: `repeating-linear-gradient(
                          45deg,
                          transparent,
                          transparent 2px,
                          rgba(6, 182, 212, 0.15) 2px,
                          rgba(6, 182, 212, 0.15) 4px
                        )`
                      }}
                    />
                  </div>

                  {/* Advanced corner tech brackets */}
                  <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-cyan-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-cyan-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-cyan-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-cyan-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />

                  {/* Header status bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10 p-10 text-center space-y-8">
                    {/* Enhanced Profile Image */}
                    <div className="relative group/image">
                      {/* Multiple layered glows */}
                      <div className="absolute -inset-8 bg-gradient-to-r from-cyan-500/40 to-blue-500/40 rounded-full blur-3xl opacity-50 group-hover/image:opacity-100 transition-opacity duration-500" />
                      <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 to-blue-400/30 rounded-full blur-2xl opacity-70 group-hover/image:opacity-100 transition-opacity duration-300" />
                      <div className="absolute -inset-4 bg-gradient-to-r from-cyan-300/20 to-blue-300/20 rounded-full blur-xl opacity-90 group-hover/image:opacity-100 transition-opacity duration-200" />
                      
                      {/* Image container with advanced styling */}
                      <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-cyan-500/60 shadow-2xl shadow-cyan-500/50 group-hover/image:border-cyan-400/100 transition-all duration-500 group-hover/image:scale-110 group-hover/image:rotate-3">
                        <Image
                          src="/L-P.png"
                          alt="Mr. Lakshitha Perera"
                          fill
                          className="object-cover transition-transform duration-700 group-hover/image:scale-125"
                          sizes="160px"
                        />
                        {/* Enhanced overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/30 via-transparent to-transparent group-hover/image:from-cyan-900/10 transition-colors duration-500" />
                      </div>
                      
                      {/* Enhanced status indicator */}
                      <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full p-3 shadow-xl shadow-cyan-500/50 group-hover/image:scale-125 transition-transform duration-300">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>

                      {/* Floating particles around image */}
                      <div className="absolute inset-0 pointer-events-none">
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover/image:opacity-100 animate-bounce"
                            style={{
                              left: `${20 + i * 30}%`,
                              top: `${15 + i * 25}%`,
                              animationDelay: `${i * 0.3}s`,
                              animationDuration: '2s'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    
                    {/* Enhanced Name Section */}
                    <div className="space-y-4">
                      <h4 className="text-2xl font-bold text-white font-mono tracking-wider group-hover:text-cyan-300 transition-colors duration-300 group-hover:scale-105 transform">
                        MR. LAKSHITHA PERERA
                      </h4>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative inline-flex items-center bg-cyan-500/20 px-4 py-2 rounded-xl border border-cyan-500/50 backdrop-blur-sm group-hover:bg-cyan-500/30 transition-colors duration-300">
                          <div className="w-3 h-3 bg-cyan-400 rounded-full mr-3 animate-pulse" />
                          <span className="text-cyan-300 font-mono text-sm font-semibold">Cloud Security Engineer</span>
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Credentials Section */}
                    <div className="bg-gradient-to-br from-black/50 to-cyan-900/20 rounded-2xl p-6 border border-cyan-500/30 backdrop-blur-sm group-hover:border-cyan-400/60 transition-colors duration-500">
                      <div className="space-y-4 text-cyan-300 font-mono text-sm">
                        <div className="flex items-center justify-center pb-3 border-b border-cyan-500/20">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3 animate-pulse" />
                          <span className="font-semibold">BSc in Networking and Network Security</span>
                        </div>
                        <div className="flex flex-wrap justify-center gap-2 mb-4">
                          {['CRTA', 'MCBTA', 'CEH', 'CND', 'CAPT', 'CWSE'].map((cert, idx) => (
                            <span key={idx} className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-3 py-1 rounded-lg text-xs border border-cyan-500/40 hover:border-cyan-400/60 hover:bg-cyan-500/30 transition-colors duration-300 transform hover:scale-105">
                              {cert}
                            </span>
                          ))}
                        </div>
                        <div className="text-center text-xs leading-relaxed">
                          <p className="mb-2">🚀 <span className="text-cyan-200 font-semibold">Cloud Security Innovator</span></p>
                          <p>Mastering cloud infrastructures and securing digital frontiers with cutting-edge technology and unwavering dedication to cybersecurity excellence.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Manisha Dilshan */}
              <div className="group relative">
                {/* Multiple animated glow layers */}
                <div className="absolute -inset-6 bg-gradient-to-r from-green-600/30 via-emerald-600/20 to-green-600/30 rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 animate-pulse transition-opacity duration-700" />
                <div className="absolute -inset-4 bg-gradient-to-r from-green-500/20 via-emerald-500/10 to-green-500/20 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative bg-gradient-to-br from-green-500/8 via-black/85 to-emerald-500/8 backdrop-blur-3xl border-2 border-green-500/40 rounded-3xl overflow-hidden group-hover:border-green-400/80 transition-all duration-500 transform group-hover:scale-[1.02]">
                  {/* Enhanced scan lines effect */}
                  <div className="absolute inset-0 opacity-10">
                    <div 
                      className="absolute inset-0"
                      style={{
                        background: `repeating-linear-gradient(
                          45deg,
                          transparent,
                          transparent 2px,
                          rgba(34, 197, 94, 0.15) 2px,
                          rgba(34, 197, 94, 0.15) 4px
                        )`
                      }}
                    />
                  </div>

                  {/* Advanced corner tech brackets */}
                  <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-green-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-green-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-green-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-green-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />

                  {/* Header status bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10 p-10 text-center space-y-8">
                    {/* Enhanced Profile Image */}
                    <div className="relative group/image">
                      {/* Multiple layered glows */}
                      <div className="absolute -inset-8 bg-gradient-to-r from-green-500/40 to-emerald-500/40 rounded-full blur-3xl opacity-50 group-hover/image:opacity-100 transition-opacity duration-500" />
                      <div className="absolute -inset-6 bg-gradient-to-r from-green-400/30 to-emerald-400/30 rounded-full blur-2xl opacity-70 group-hover/image:opacity-100 transition-opacity duration-300" />
                      <div className="absolute -inset-4 bg-gradient-to-r from-green-300/20 to-emerald-300/20 rounded-full blur-xl opacity-90 group-hover/image:opacity-100 transition-opacity duration-200" />
                      
                      {/* Image container with advanced styling */}
                      <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-green-500/60 shadow-2xl shadow-green-500/50 group-hover/image:border-green-400/100 transition-all duration-500 group-hover/image:scale-110 group-hover/image:rotate-3">
                        <Image
                          src="/M-D.png"
                          alt="Mr. Manisha Dilshan"
                          fill
                          className="object-cover transition-transform duration-700 group-hover/image:scale-125"
                          sizes="160px"
                        />
                        {/* Enhanced overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 via-transparent to-transparent group-hover/image:from-green-900/10 transition-colors duration-500" />
                      </div>
                      
                      {/* Enhanced status indicator */}
                      <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full p-3 shadow-xl shadow-green-500/50 group-hover/image:scale-125 transition-transform duration-300">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>

                      {/* Floating particles around image */}
                      <div className="absolute inset-0 pointer-events-none">
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-1 h-1 bg-green-400 rounded-full opacity-0 group-hover/image:opacity-100 animate-bounce"
                            style={{
                              left: `${20 + i * 30}%`,
                              top: `${15 + i * 25}%`,
                              animationDelay: `${i * 0.3}s`,
                              animationDuration: '2s'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    
                    {/* Enhanced Name Section */}
                    <div className="space-y-4">
                      <h4 className="text-2xl font-bold text-white font-mono tracking-wider group-hover:text-green-300 transition-colors duration-300 group-hover:scale-105 transform">
                        MR. MANISHA DILSHAN
                      </h4>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-500/30 to-emerald-500/30 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative inline-flex items-center bg-green-500/20 px-4 py-2 rounded-xl border border-green-500/50 backdrop-blur-sm group-hover:bg-green-500/30 transition-colors duration-300">
                          <div className="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse" />
                          <span className="text-green-300 font-mono text-sm font-semibold">Web Security Specialist</span>
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Credentials Section */}
                    <div className="bg-gradient-to-br from-black/50 to-green-900/20 rounded-2xl p-6 border border-green-500/30 backdrop-blur-sm group-hover:border-green-400/60 transition-colors duration-500">
                      <div className="space-y-4 text-green-300 font-mono text-sm">
                        <div className="flex flex-wrap justify-center gap-2 pb-3 border-b border-green-500/20">
                          {['CCNA', 'CCSP', 'CISSP'].map((cert, idx) => (
                            <span key={idx} className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 px-3 py-1 rounded-lg text-xs border border-green-500/40 hover:border-green-400/60 hover:bg-green-500/30 transition-colors duration-300 transform hover:scale-105">
                              {cert}
                            </span>
                          ))}
                        </div>
                        <div className="text-center">
                          <div className="inline-flex items-center bg-gradient-to-r from-green-600/20 to-emerald-600/20 px-4 py-2 rounded-lg border border-green-600/40 mb-3">
                            <div className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse" />
                            <span className="font-semibold text-xs">HOF Indian Gov | HOF UK | HOF SL CERT</span>
                          </div>
                        </div>
                        <div className="text-center text-xs leading-relaxed">
                          <p className="mb-2">🛡️ <span className="text-green-200 font-semibold">Web Security Guardian</span></p>
                          <p>Champion of web application security with multiple Hall of Fame recognitions. Protecting digital assets through ethical hacking and responsible disclosure.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shalitha Maduwantha */}
              <div className="group relative">
                {/* Multiple animated glow layers */}
                <div className="absolute -inset-6 bg-gradient-to-r from-yellow-600/30 via-orange-600/20 to-yellow-600/30 rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 animate-pulse transition-opacity duration-700" />
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-500/20 via-orange-500/10 to-yellow-500/20 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative bg-gradient-to-br from-yellow-500/8 via-black/85 to-orange-500/8 backdrop-blur-3xl border-2 border-yellow-500/40 rounded-3xl overflow-hidden group-hover:border-yellow-400/80 transition-all duration-500 transform group-hover:scale-[1.02]">
                  {/* Enhanced scan lines effect */}
                  <div className="absolute inset-0 opacity-10">
                    <div 
                      className="absolute inset-0"
                      style={{
                        background: `repeating-linear-gradient(
                          45deg,
                          transparent,
                          transparent 2px,
                          rgba(234, 179, 8, 0.15) 2px,
                          rgba(234, 179, 8, 0.15) 4px
                        )`
                      }}
                    />
                  </div>

                  {/* Advanced corner tech brackets */}
                  <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-yellow-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-yellow-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-yellow-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-yellow-400/80 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />

                  {/* Header status bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10 p-10 text-center space-y-8">
                    {/* Enhanced Profile Image */}
                    <div className="relative group/image">
                      {/* Multiple layered glows */}
                      <div className="absolute -inset-8 bg-gradient-to-r from-yellow-500/40 to-orange-500/40 rounded-full blur-3xl opacity-50 group-hover/image:opacity-100 transition-opacity duration-500" />
                      <div className="absolute -inset-6 bg-gradient-to-r from-yellow-400/30 to-orange-400/30 rounded-full blur-2xl opacity-70 group-hover/image:opacity-100 transition-opacity duration-300" />
                      <div className="absolute -inset-4 bg-gradient-to-r from-yellow-300/20 to-orange-300/20 rounded-full blur-xl opacity-90 group-hover/image:opacity-100 transition-opacity duration-200" />
                      
                      {/* Image container with advanced styling */}
                      <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-yellow-500/60 shadow-2xl shadow-yellow-500/50 group-hover/image:border-yellow-400/100 transition-all duration-500 group-hover/image:scale-110 group-hover/image:rotate-3">
                        <Image
                          src="/S-M.png"
                          alt="Mr. Shalitha Maduwantha"
                          fill
                          className="object-cover transition-transform duration-700 group-hover/image:scale-125"
                          sizes="160px"
                        />
                        {/* Enhanced overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/30 via-transparent to-transparent group-hover/image:from-yellow-900/10 transition-colors duration-500" />
                      </div>
                      
                      {/* Enhanced status indicator */}
                      <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full p-3 shadow-xl shadow-yellow-500/50 group-hover/image:scale-125 transition-transform duration-300">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>

                      {/* Floating particles around image */}
                      <div className="absolute inset-0 pointer-events-none">
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-1 h-1 bg-yellow-400 rounded-full opacity-0 group-hover/image:opacity-100 animate-bounce"
                            style={{
                              left: `${20 + i * 30}%`,
                              top: `${15 + i * 25}%`,
                              animationDelay: `${i * 0.3}s`,
                              animationDuration: '2s'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    
                    {/* Enhanced Name Section */}
                    <div className="space-y-4">
                      <h4 className="text-2xl font-bold text-white font-mono tracking-wider group-hover:text-yellow-300 transition-colors duration-300 group-hover:scale-105 transform">
                        MR. SHALITHA MADUWANTHA
                      </h4>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/30 to-orange-500/30 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative inline-flex items-center bg-yellow-500/20 px-4 py-2 rounded-xl border border-yellow-500/50 backdrop-blur-sm group-hover:bg-yellow-500/30 transition-colors duration-300">
                          <div className="w-3 h-3 bg-yellow-400 rounded-full mr-3 animate-pulse" />
                          <span className="text-yellow-300 font-mono text-sm font-semibold">Jr Pentester</span>
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Credentials Section */}
                    <div className="bg-gradient-to-br from-black/50 to-yellow-900/20 rounded-2xl p-6 border border-yellow-500/30 backdrop-blur-sm group-hover:border-yellow-400/60 transition-colors duration-500">
                      <div className="space-y-4 text-yellow-300 font-mono text-sm">
                        <div className="flex items-center justify-center pb-3 border-b border-yellow-500/20">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3 animate-pulse" />
                          <span className="font-semibold">BICT (HONS) RUSL</span>
                        </div>
                        <div className="flex flex-wrap justify-center gap-2 mb-3">
                          {['Azure AZ 900', 'CAP', 'CNSP'].map((cert, idx) => (
                            <span key={idx} className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 px-3 py-1 rounded-lg text-xs border border-yellow-500/40 hover:border-yellow-400/60 hover:bg-yellow-500/30 transition-colors duration-300 transform hover:scale-105">
                              {cert}
                            </span>
                          ))}
                        </div>
                        <div className="text-center">
                          <span className="bg-gradient-to-r from-orange-500/20 to-red-500/20 px-3 py-1 rounded-lg text-xs border border-orange-500/40 mb-3 inline-block">
                            Dip in Cyber Security
                          </span>
                        </div>
                        <div className="text-center text-xs leading-relaxed">
                          <p className="mb-2">🔍 <span className="text-yellow-200 font-semibold">Penetration Testing Specialist</span></p>
                          <p>Rising cybersecurity talent with expertise in penetration testing and vulnerability assessment. Passionate about securing systems through ethical hacking and continuous learning.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Join CTA */}
      <div className="relative z-10 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-2xl border border-green-500/40 rounded-3xl p-12 text-center">
            {/* Corner HUD elements */}
            <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-green-400/60" />
            <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-green-400/60" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-green-400/60" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-green-400/60" />

            {/* Badge */}
            <div className="inline-flex items-center rounded-full bg-green-500/20 px-6 py-3 text-sm font-semibold text-green-300 backdrop-blur-sm mb-8 border border-green-500/40 shadow-lg shadow-green-500/10">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="font-mono tracking-wider">JOIN THE ELITE</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 font-mono tracking-wider">
              READY TO JOIN OUR
              <span className="block bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                COMMUNITY?
              </span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-mono">
              Whether you're a complete beginner or an experienced professional, 
              there's a place for you in <span className="text-green-300 font-semibold">VulnHat's elite security community</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/contact"
                className="group bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-black font-mono font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/40 transform hover:scale-105"
              >
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  GET IN TOUCH
                </span>
              </Link>
              <Link
                href="/workshops"
                className="group border-2 border-green-500 text-green-300 hover:bg-green-500/10 font-mono font-bold px-8 py-4 rounded-xl hover:border-green-400 hover:text-green-200 transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  EXPLORE WORKSHOPS ↗
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}