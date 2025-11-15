'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { useTheme } from '@/contexts/ThemeContext'

export default function Projects() {
  const { ageGroup } = useTheme()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const isYoung = ageGroup === 'young'

  const categories = [
    { id: 'all', label: 'All Projects', icon: '🌟' },
    { id: 'robotics', label: 'Robotics', icon: '🤖' },
    { id: 'electronics', label: 'Electronics', icon: '⚡' },
    { id: 'coding', label: 'Coding', icon: '💻' },
    { id: 'crafts', label: 'Crafts', icon: '🎨' },
  ]

  const projects = [
    {
      id: 1,
      title: 'LED Light Show',
      category: 'electronics',
      difficulty: 'Easy',
      time: '30 min',
      icon: '💡',
      description: 'Create a colorful LED light display',
      steps: 5,
      materials: ['LEDs', 'Breadboard', 'Resistors']
    },
    {
      id: 2,
      title: 'Line Following Robot',
      category: 'robotics',
      difficulty: 'Medium',
      time: '2 hours',
      icon: '🤖',
      description: 'Build a robot that follows a black line',
      steps: 8,
      materials: ['Motors', 'Sensors', 'Arduino']
    },
    {
      id: 3,
      title: 'Weather Station',
      category: 'electronics',
      difficulty: 'Medium',
      time: '1.5 hours',
      icon: '🌤️',
      description: 'Monitor temperature and humidity',
      steps: 6,
      materials: ['DHT Sensor', 'Display', 'Arduino']
    },
    {
      id: 4,
      title: 'Simple Calculator',
      category: 'coding',
      difficulty: 'Easy',
      time: '45 min',
      icon: '🔢',
      description: 'Code your own calculator app',
      steps: 4,
      materials: ['Computer', 'Python']
    },
    {
      id: 5,
      title: 'Paper Circuit Card',
      category: 'crafts',
      difficulty: 'Easy',
      time: '20 min',
      icon: '🎨',
      description: 'Make a greeting card with lights',
      steps: 3,
      materials: ['Paper', 'LED', 'Battery', 'Tape']
    },
    {
      id: 6,
      title: 'Smart Plant Monitor',
      category: 'electronics',
      difficulty: 'Hard',
      time: '3 hours',
      icon: '🌱',
      description: 'Monitor soil moisture automatically',
      steps: 10,
      materials: ['Moisture Sensor', 'Pump', 'Arduino']
    },
  ]

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory)

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Easy': return isYoung ? 'bg-green-400' : 'bg-green-500'
      case 'Medium': return isYoung ? 'bg-yellow-400' : 'bg-yellow-500'
      case 'Hard': return isYoung ? 'bg-red-400' : 'bg-red-500'
      default: return 'bg-gray-400'
    }
  }

  return (
    <div className={`min-h-screen ${
      isYoung 
        ? 'bg-gradient-to-br from-orange-200 via-red-200 to-pink-200' 
        : 'bg-gray-50 dark:bg-gray-900'
    }`}>
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className={`text-4xl font-bold mb-2 ${
            isYoung 
              ? 'text-orange-800 font-comic' 
              : 'text-gray-900 dark:text-white'
          }`}>
            🔨 DIY Projects
          </h1>
          <p className={`text-lg ${
            isYoung ? 'text-orange-600' : 'text-gray-600 dark:text-gray-400'
          }`}>
            Build amazing things step-by-step
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                selectedCategory === cat.id
                  ? isYoung
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : 'bg-blue-500 text-white shadow-lg'
                  : isYoung
                  ? 'bg-white border-2 border-orange-400 text-orange-700'
                  : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`${
                isYoung
                  ? 'bg-white border-4 border-orange-400 shadow-xl'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
              } rounded-2xl p-6 hover:shadow-2xl transform hover:scale-105 transition-all cursor-pointer`}
            >
              <div className="text-6xl mb-4 text-center">{project.icon}</div>
              
              <h3 className={`text-xl font-bold mb-2 ${
                isYoung ? 'text-orange-800' : 'text-gray-900 dark:text-white'
              }`}>
                {project.title}
              </h3>
              
              <p className={`text-sm mb-4 ${
                isYoung ? 'text-orange-600' : 'text-gray-600 dark:text-gray-400'
              }`}>
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`${getDifficultyColor(project.difficulty)} text-white text-xs px-3 py-1 rounded-full font-semibold`}>
                  {project.difficulty}
                </span>
                <span className={`${
                  isYoung ? 'bg-blue-400' : 'bg-blue-500'
                } text-white text-xs px-3 py-1 rounded-full font-semibold`}>
                  ⏱️ {project.time}
                </span>
                <span className={`${
                  isYoung ? 'bg-purple-400' : 'bg-purple-500'
                } text-white text-xs px-3 py-1 rounded-full font-semibold`}>
                  📋 {project.steps} steps
                </span>
              </div>

              <div className={`border-t ${
                isYoung ? 'border-orange-200' : 'border-gray-200 dark:border-gray-700'
              } pt-4`}>
                <p className={`text-sm font-semibold mb-2 ${
                  isYoung ? 'text-orange-800' : 'text-gray-900 dark:text-white'
                }`}>
                  📦 Materials:
                </p>
                <div className="flex flex-wrap gap-1">
                  {project.materials.map((material, idx) => (
                    <span
                      key={idx}
                      className={`text-xs px-2 py-1 rounded ${
                        isYoung
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {material}
                    </span>
                  ))}
                </div>
              </div>

              <button className={`w-full mt-4 py-3 rounded-xl font-semibold transition-all ${
                isYoung
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}>
                Start Project →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
