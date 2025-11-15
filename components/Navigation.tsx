'use client'

import Link from 'next/link'
import { useTheme } from '@/contexts/ThemeContext'
import { useState } from 'react'

export default function Navigation() {
  const { ageGroup, isDark, toggleDark } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const isYoung = ageGroup === 'young'

  const navLinks = [
    { href: '/dashboard', label: '🏠 Dashboard', icon: '🏠' },
    { href: '/robotics', label: '🤖 Robotics', icon: '🤖' },
    { href: '/coding', label: '💻 Coding', icon: '💻' },
    { href: '/projects', label: '🔨 Projects', icon: '🔨' },
    { href: '/lessons', label: '📚 Lessons', icon: '📚' },
    { href: '/community', label: '👥 Community', icon: '👥' },
    { href: '/challenges', label: '🏆 Challenges', icon: '🏆' },
    { href: '/chatbot', label: '💬 AI Helper', icon: '💬' },
  ]

  return (
    <nav className={`${
      isYoung 
        ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500' 
        : isDark ? 'bg-gray-900 border-b border-gray-800' : 'bg-white border-b border-gray-200'
    } sticky top-0 z-50 shadow-lg`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/dashboard" className={`flex items-center space-x-2 ${
            isYoung ? 'text-white' : isDark ? 'text-white' : 'text-gray-900'
          }`}>
            <span className="text-2xl">🚀</span>
            <span className={`font-bold text-xl ${isYoung ? 'font-comic' : ''}`}>
              Invent-Atlas
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg transition-all ${
                  isYoung
                    ? 'text-white hover:bg-white/20 font-semibold'
                    : isDark
                    ? 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {isYoung ? link.icon : link.label.split(' ')[1]}
              </Link>
            ))}
            
            <button
              onClick={toggleDark}
              className={`ml-4 px-3 py-2 rounded-lg ${
                isYoung
                  ? 'bg-white/20 text-white'
                  : isDark
                  ? 'bg-gray-800 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg ${
              isYoung ? 'text-white' : isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className={`md:hidden ${
          isYoung ? 'bg-purple-600' : isDark ? 'bg-gray-800' : 'bg-white'
        } border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-3 py-2 rounded-lg ${
                  isYoung
                    ? 'text-white hover:bg-white/20'
                    : isDark
                    ? 'text-gray-300 hover:bg-gray-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
