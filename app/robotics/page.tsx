'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { useTheme } from '@/contexts/ThemeContext'

export default function Robotics() {
  const { ageGroup } = useTheme()
  const [selectedRobot, setSelectedRobot] = useState<string | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [position, setPosition] = useState({ x: 50, y: 50 })

  const isYoung = ageGroup === 'young'

  const robots = [
    { id: '1', name: 'RoboBot 3000', type: 'Wheeled', status: 'online', icon: '🤖' },
    { id: '2', name: 'ArmBot Pro', type: 'Robotic Arm', status: 'online', icon: '🦾' },
    { id: '3', name: 'DroneX', type: 'Flying Drone', status: 'offline', icon: '🚁' },
  ]

  const handleConnect = (robotId: string) => {
    setSelectedRobot(robotId)
    setIsConnected(true)
  }

  const handleMove = (direction: string) => {
    setPosition(prev => {
      switch(direction) {
        case 'up': return { ...prev, y: Math.max(0, prev.y - 10) }
        case 'down': return { ...prev, y: Math.min(100, prev.y + 10) }
        case 'left': return { ...prev, x: Math.max(0, prev.x - 10) }
        case 'right': return { ...prev, x: Math.min(100, prev.x + 10) }
        default: return prev
      }
    })
  }

  return (
    <div className={`min-h-screen ${
      isYoung 
        ? 'bg-gradient-to-br from-blue-200 via-cyan-200 to-teal-200' 
        : 'bg-gray-50 dark:bg-gray-900'
    }`}>
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className={`text-4xl font-bold mb-2 ${
            isYoung 
              ? 'text-blue-800 font-comic' 
              : 'text-gray-900 dark:text-white'
          }`}>
            🤖 Robotics Control Center
          </h1>
          <p className={`text-lg ${
            isYoung ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'
          }`}>
            Connect and control your robots
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={`lg:col-span-1 ${
            isYoung
              ? 'bg-white border-4 border-blue-400 shadow-xl'
              : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
          } rounded-2xl p-6`}>
            <h2 className={`text-2xl font-bold mb-4 ${
              isYoung ? 'text-blue-800' : 'text-gray-900 dark:text-white'
            }`}>
              Available Robots
            </h2>
            
            <div className="space-y-3">
              {robots.map((robot) => (
                <div
                  key={robot.id}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedRobot === robot.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                  } ${robot.status === 'offline' ? 'opacity-50' : ''}`}
                  onClick={() => robot.status === 'online' && handleConnect(robot.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{robot.icon}</div>
                      <div>
                        <div className={`font-semibold ${
                          isYoung ? 'text-blue-800' : 'text-gray-900 dark:text-white'
                        }`}>
                          {robot.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {robot.type}
                        </div>
                      </div>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${
                      robot.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`lg:col-span-2 ${
            isYoung
              ? 'bg-white border-4 border-blue-400 shadow-xl'
              : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
          } rounded-2xl p-6`}>
            <h2 className={`text-2xl font-bold mb-4 ${
              isYoung ? 'text-blue-800' : 'text-gray-900 dark:text-white'
            }`}>
              Control Panel
            </h2>

            {!isConnected ? (
              <div className="flex items-center justify-center h-96 text-center">
                <div>
                  <div className="text-6xl mb-4">🔌</div>
                  <p className={`text-lg ${
                    isYoung ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    Select a robot to start controlling
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className={`relative h-96 rounded-xl ${
                  isYoung ? 'bg-blue-100' : 'bg-gray-100 dark:bg-gray-700'
                } overflow-hidden`}>
                  <div 
                    className="absolute w-12 h-12 text-4xl transition-all duration-300"
                    style={{ 
                      left: `${position.x}%`, 
                      top: `${position.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    🤖
                  </div>
                  
                  <div className="absolute top-4 left-4 bg-white dark:bg-gray-800 rounded-lg px-4 py-2 shadow-lg">
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">
                      Position: X: {position.x.toFixed(0)}%, Y: {position.y.toFixed(0)}%
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <button
                    onClick={() => handleMove('up')}
                    className={`w-16 h-16 rounded-lg font-bold text-2xl ${
                      isYoung
                        ? 'bg-gradient-to-br from-blue-400 to-cyan-400 text-white'
                        : 'bg-blue-500 hover:bg-blue-600 text-white'
                    } shadow-lg hover:shadow-xl transition-all`}
                  >
                    ⬆️
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleMove('left')}
                      className={`w-16 h-16 rounded-lg font-bold text-2xl ${
                        isYoung
                          ? 'bg-gradient-to-br from-blue-400 to-cyan-400 text-white'
                          : 'bg-blue-500 hover:bg-blue-600 text-white'
                      } shadow-lg hover:shadow-xl transition-all`}
                    >
                      ⬅️
                    </button>
                    <button
                      onClick={() => setPosition({ x: 50, y: 50 })}
                      className={`w-16 h-16 rounded-lg font-bold text-sm ${
                        isYoung
                          ? 'bg-gradient-to-br from-gray-400 to-gray-500 text-white'
                          : 'bg-gray-500 hover:bg-gray-600 text-white'
                      } shadow-lg hover:shadow-xl transition-all`}
                    >
                      🎯
                    </button>
                    <button
                      onClick={() => handleMove('right')}
                      className={`w-16 h-16 rounded-lg font-bold text-2xl ${
                        isYoung
                          ? 'bg-gradient-to-br from-blue-400 to-cyan-400 text-white'
                          : 'bg-blue-500 hover:bg-blue-600 text-white'
                      } shadow-lg hover:shadow-xl transition-all`}
                    >
                      ➡️
                    </button>
                  </div>
                  <button
                    onClick={() => handleMove('down')}
                    className={`w-16 h-16 rounded-lg font-bold text-2xl ${
                      isYoung
                        ? 'bg-gradient-to-br from-blue-400 to-cyan-400 text-white'
                        : 'bg-blue-500 hover:bg-blue-600 text-white'
                    } shadow-lg hover:shadow-xl transition-all`}
                  >
                    ⬇️
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
