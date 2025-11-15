'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/Navigation'
import { useTheme } from '@/contexts/ThemeContext'
import Link from 'next/link'

export default function Dashboard() {
  const router = useRouter()
  const { ageGroup, setAgeGroup } = useTheme()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/auth/signin')
      return
    }
    const parsed = JSON.parse(userData)
    setUser(parsed)
    setAgeGroup(parsed.age < 13 ? 'young' : 'teen')
  }, [router, setAgeGroup])

  if (!user) return null

  const isYoung = ageGroup === 'young'

  const modules = [
    { 
      title: 'Robotics', 
      icon: '🤖', 
      href: '/robotics',
      color: 'from-blue-500 to-cyan-500',
      description: 'Control and program robots'
    },
    { 
      title: 'Coding', 
      icon: '💻', 
      href: '/coding',
      color: 'from-purple-500 to-pink-500',
      description: 'Learn block & Python coding'
    },
    { 
      title: 'Projects', 
      icon: '🔨', 
      href: '/projects',
      color: 'from-orange-500 to-red-500',
      description: 'DIY maker projects'
    },
    { 
      title: 'Lessons', 
      icon: '📚', 
      href: '/lessons',
      color: 'from-green-500 to-teal-500',
      description: 'Interactive STEM lessons'
    },
    { 
      title: 'Quizzes', 
      icon: '📝', 
      href: '/quizzes',
      color: 'from-yellow-500 to-orange-500',
      description: 'Test your knowledge'
    },
    { 
      title: 'Community', 
      icon: '👥', 
      href: '/community',
      color: 'from-pink-500 to-rose-500',
      description: 'Share with friends'
    },
    { 
      title: 'Challenges', 
      icon: '🏆', 
      href: '/challenges',
      color: 'from-indigo-500 to-purple-500',
      description: 'Compete and win'
    },
    { 
      title: 'AI Helper', 
      icon: '💬', 
      href: '/chatbot',
      color: 'from-teal-500 to-green-500',
      description: 'Ask me anything!'
    },
  ]

  const stats = [
    { label: 'Points', value: user.points || 0, icon: '⭐' },
    { label: 'Level', value: user.level || 1, icon: '🎯' },
    { label: 'Projects', value: 0, icon: '🔨' },
    { label: 'Badges', value: 0, icon: '🏅' },
  ]

  return (
    <div className={`min-h-screen ${
      isYoung 
        ? 'bg-gradient-to-br from-purple-200 via-pink-200 to-yellow-200' 
        : 'bg-gray-50 dark:bg-gray-900'
    }`}>
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`mb-8 ${isYoung ? 'text-center' : ''}`}>
          <h1 className={`text-4xl font-bold mb-2 ${
            isYoung 
              ? 'text-purple-800 font-comic' 
              : 'text-gray-900 dark:text-white'
          }`}>
            {isYoung ? `🎉 Welcome back, ${user.name}! 🎉` : `Welcome back, ${user.name}`}
          </h1>
          <p className={`text-lg ${
            isYoung ? 'text-purple-600' : 'text-gray-600 dark:text-gray-400'
          }`}>
            {isYoung ? 'Ready for an awesome adventure?' : 'Continue your STEM learning journey'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`${
                isYoung
                  ? 'bg-white border-4 border-purple-400 shadow-lg'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
              } rounded-2xl p-6 text-center transform hover:scale-105 transition-transform`}
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className={`text-3xl font-bold mb-1 ${
                isYoung ? 'text-purple-600' : 'text-gray-900 dark:text-white'
              }`}>
                {stat.value}
              </div>
              <div className={`text-sm ${
                isYoung ? 'text-purple-500' : 'text-gray-600 dark:text-gray-400'
              }`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module) => (
            <Link
              key={module.title}
              href={module.href}
              className={`${
                isYoung
                  ? 'bg-white border-4 border-purple-400 shadow-xl'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
              } rounded-2xl p-6 hover:shadow-2xl transform hover:scale-105 transition-all group`}
            >
              <div className={`bg-gradient-to-br ${module.color} rounded-xl p-4 mb-4 text-center`}>
                <div className="text-5xl">{module.icon}</div>
              </div>
              <h3 className={`text-xl font-bold mb-2 ${
                isYoung 
                  ? 'text-purple-800 font-comic' 
                  : 'text-gray-900 dark:text-white'
              }`}>
                {module.title}
              </h3>
              <p className={`text-sm ${
                isYoung ? 'text-purple-600' : 'text-gray-600 dark:text-gray-400'
              }`}>
                {module.description}
              </p>
            </Link>
          ))}
        </div>

        {user.role === 'TEACHER' && (
          <div className="mt-8">
            <Link
              href="/teacher"
              className="block bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl p-6 hover:shadow-xl transform hover:scale-105 transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">👨‍🏫 Teacher Dashboard</h3>
                  <p className="text-indigo-100">Manage assignments and track student progress</p>
                </div>
                <div className="text-4xl">→</div>
              </div>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
