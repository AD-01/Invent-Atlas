'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { useTheme } from '@/contexts/ThemeContext'

export default function Lessons() {
  const { ageGroup } = useTheme()
  const [selectedSubject, setSelectedSubject] = useState('all')

  const isYoung = ageGroup === 'young'

  const subjects = [
    { id: 'all', label: 'All Subjects', icon: '🌟' },
    { id: 'science', label: 'Science', icon: '🔬' },
    { id: 'technology', label: 'Technology', icon: '💻' },
    { id: 'engineering', label: 'Engineering', icon: '⚙️' },
    { id: 'math', label: 'Math', icon: '🔢' },
  ]

  const lessons = [
    {
      id: 1,
      title: 'How Electricity Works',
      subject: 'science',
      ageGroup: 'young',
      duration: '15 min',
      icon: '⚡',
      description: 'Learn about circuits and electricity',
      progress: 0,
      topics: ['Circuits', 'Batteries', 'Conductors']
    },
    {
      id: 2,
      title: 'Introduction to Coding',
      subject: 'technology',
      ageGroup: 'young',
      duration: '20 min',
      icon: '💻',
      description: 'Start your coding journey',
      progress: 30,
      topics: ['Variables', 'Loops', 'Functions']
    },
    {
      id: 3,
      title: 'Simple Machines',
      subject: 'engineering',
      ageGroup: 'young',
      duration: '18 min',
      icon: '⚙️',
      description: 'Discover levers, pulleys, and gears',
      progress: 100,
      topics: ['Levers', 'Pulleys', 'Wheels']
    },
    {
      id: 4,
      title: 'Fractions Made Easy',
      subject: 'math',
      ageGroup: 'young',
      duration: '12 min',
      icon: '🍕',
      description: 'Understand fractions with pizza!',
      progress: 50,
      topics: ['Halves', 'Quarters', 'Addition']
    },
    {
      id: 5,
      title: 'Physics of Motion',
      subject: 'science',
      ageGroup: 'teen',
      duration: '25 min',
      icon: '🚀',
      description: 'Newton\'s laws and motion',
      progress: 0,
      topics: ['Force', 'Acceleration', 'Momentum']
    },
    {
      id: 6,
      title: 'Web Development Basics',
      subject: 'technology',
      ageGroup: 'teen',
      duration: '30 min',
      icon: '🌐',
      description: 'Build your first website',
      progress: 20,
      topics: ['HTML', 'CSS', 'JavaScript']
    },
    {
      id: 7,
      title: 'Robotics Engineering',
      subject: 'engineering',
      ageGroup: 'teen',
      duration: '35 min',
      icon: '🤖',
      description: 'Design and build robots',
      progress: 0,
      topics: ['Sensors', 'Motors', 'Programming']
    },
    {
      id: 8,
      title: 'Algebra Fundamentals',
      subject: 'math',
      ageGroup: 'teen',
      duration: '28 min',
      icon: '📐',
      description: 'Master equations and variables',
      progress: 60,
      topics: ['Equations', 'Variables', 'Graphing']
    },
  ]

  const filteredLessons = lessons.filter(lesson => 
    (selectedSubject === 'all' || lesson.subject === selectedSubject) &&
    (lesson.ageGroup === ageGroup || lesson.ageGroup === 'all')
  )

  return (
    <div className={`min-h-screen ${
      isYoung 
        ? 'bg-gradient-to-br from-green-200 via-teal-200 to-blue-200' 
        : 'bg-gray-50 dark:bg-gray-900'
    }`}>
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className={`text-4xl font-bold mb-2 ${
            isYoung 
              ? 'text-green-800 font-comic' 
              : 'text-gray-900 dark:text-white'
          }`}>
            📚 STEM Lessons
          </h1>
          <p className={`text-lg ${
            isYoung ? 'text-green-600' : 'text-gray-600 dark:text-gray-400'
          }`}>
            Interactive lessons to expand your knowledge
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          {subjects.map((subject) => (
            <button
              key={subject.id}
              onClick={() => setSelectedSubject(subject.id)}
              className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                selectedSubject === subject.id
                  ? isYoung
                    ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg'
                    : 'bg-blue-500 text-white shadow-lg'
                  : isYoung
                  ? 'bg-white border-2 border-green-400 text-green-700'
                  : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {subject.icon} {subject.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredLessons.map((lesson) => (
            <div
              key={lesson.id}
              className={`${
                isYoung
                  ? 'bg-white border-4 border-green-400 shadow-xl'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
              } rounded-2xl p-6 hover:shadow-2xl transform hover:scale-105 transition-all cursor-pointer`}
            >
              <div className="flex items-start gap-4">
                <div className="text-5xl">{lesson.icon}</div>
                
                <div className="flex-1">
                  <h3 className={`text-xl font-bold mb-2 ${
                    isYoung ? 'text-green-800' : 'text-gray-900 dark:text-white'
                  }`}>
                    {lesson.title}
                  </h3>
                  
                  <p className={`text-sm mb-3 ${
                    isYoung ? 'text-green-600' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {lesson.description}
                  </p>

                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      isYoung
                        ? 'bg-blue-400 text-white'
                        : 'bg-blue-500 text-white'
                    }`}>
                      ⏱️ {lesson.duration}
                    </span>
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      lesson.progress === 100
                        ? 'bg-green-500 text-white'
                        : lesson.progress > 0
                        ? 'bg-yellow-500 text-white'
                        : isYoung
                        ? 'bg-gray-300 text-gray-700'
                        : 'bg-gray-500 text-white'
                    }`}>
                      {lesson.progress === 100 ? '✅ Complete' : lesson.progress > 0 ? '📖 In Progress' : '🆕 New'}
                    </span>
                  </div>

                  {lesson.progress > 0 && (
                    <div className="mb-3">
                      <div className={`w-full h-2 rounded-full ${
                        isYoung ? 'bg-green-100' : 'bg-gray-200 dark:bg-gray-700'
                      }`}>
                        <div
                          className={`h-full rounded-full ${
                            isYoung
                              ? 'bg-gradient-to-r from-green-400 to-teal-400'
                              : 'bg-blue-500'
                          }`}
                          style={{ width: `${lesson.progress}%` }}
                        />
                      </div>
                      <p className={`text-xs mt-1 ${
                        isYoung ? 'text-green-600' : 'text-gray-600 dark:text-gray-400'
                      }`}>
                        {lesson.progress}% complete
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1 mb-4">
                    {lesson.topics.map((topic, idx) => (
                      <span
                        key={idx}
                        className={`text-xs px-2 py-1 rounded ${
                          isYoung
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <button className={`w-full py-2 rounded-xl font-semibold transition-all ${
                    lesson.progress === 100
                      ? isYoung
                        ? 'bg-gray-300 text-gray-700'
                        : 'bg-gray-500 text-white'
                      : isYoung
                      ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white hover:shadow-lg'
                      : 'bg-blue-500 hover:bg-blue-600 text-white'
                  }`}>
                    {lesson.progress === 100 ? '🔄 Review' : lesson.progress > 0 ? '▶️ Continue' : '🚀 Start Lesson'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
