'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { useTheme } from '@/contexts/ThemeContext'
import dynamic from 'next/dynamic'

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false })

export default function Coding() {
  const { ageGroup } = useTheme()
  const [mode, setMode] = useState<'blocks' | 'python'>('blocks')
  const [code, setCode] = useState('# Write your Python code here\nprint("Hello, World!")')
  const [output, setOutput] = useState('')

  const isYoung = ageGroup === 'young'

  const blockExamples = [
    { id: 1, type: 'move', label: 'Move Forward', icon: '⬆️', color: 'bg-blue-500' },
    { id: 2, type: 'turn', label: 'Turn Right', icon: '↪️', color: 'bg-green-500' },
    { id: 3, type: 'loop', label: 'Repeat 3 times', icon: '🔄', color: 'bg-purple-500' },
    { id: 4, type: 'sound', label: 'Play Sound', icon: '🔊', color: 'bg-yellow-500' },
    { id: 5, type: 'led', label: 'Turn LED On', icon: '💡', color: 'bg-red-500' },
  ]

  const handleRunCode = () => {
    if (mode === 'python') {
      setOutput('Running Python code...\nHello, World!\n\nCode executed successfully! ✅')
    } else {
      setOutput('Running block code...\nMoving forward...\nTurning right...\n\nProgram completed! ✅')
    }
  }

  return (
    <div className={`min-h-screen ${
      isYoung 
        ? 'bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200' 
        : 'bg-gray-50 dark:bg-gray-900'
    }`}>
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className={`text-4xl font-bold mb-2 ${
            isYoung 
              ? 'text-purple-800 font-comic' 
              : 'text-gray-900 dark:text-white'
          }`}>
            💻 Coding Lab
          </h1>
          <p className={`text-lg ${
            isYoung ? 'text-purple-600' : 'text-gray-600 dark:text-gray-400'
          }`}>
            Learn to code with blocks or Python
          </p>
        </div>

        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setMode('blocks')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              mode === 'blocks'
                ? isYoung
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-blue-500 text-white shadow-lg'
                : isYoung
                ? 'bg-white border-2 border-purple-400 text-purple-700'
                : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            🧩 Block Coding
          </button>
          <button
            onClick={() => setMode('python')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              mode === 'python'
                ? isYoung
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-blue-500 text-white shadow-lg'
                : isYoung
                ? 'bg-white border-2 border-purple-400 text-purple-700'
                : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            🐍 Python
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={`lg:col-span-2 ${
            isYoung
              ? 'bg-white border-4 border-purple-400 shadow-xl'
              : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
          } rounded-2xl p-6`}>
            <h2 className={`text-2xl font-bold mb-4 ${
              isYoung ? 'text-purple-800' : 'text-gray-900 dark:text-white'
            }`}>
              {mode === 'blocks' ? '🧩 Block Editor' : '🐍 Python Editor'}
            </h2>

            {mode === 'blocks' ? (
              <div className="space-y-3">
                <div className={`p-4 rounded-xl ${
                  isYoung ? 'bg-purple-50' : 'bg-gray-50 dark:bg-gray-700'
                } min-h-96`}>
                  <div className="space-y-2">
                    {blockExamples.map((block) => (
                      <div
                        key={block.id}
                        className={`${block.color} text-white p-4 rounded-lg cursor-move hover:shadow-lg transition-all flex items-center gap-3`}
                        draggable
                      >
                        <span className="text-2xl">{block.icon}</span>
                        <span className="font-semibold">{block.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className={`text-sm ${
                  isYoung ? 'text-purple-600' : 'text-gray-600 dark:text-gray-400'
                }`}>
                  💡 Drag and drop blocks to create your program!
                </p>
              </div>
            ) : (
              <div className="h-96">
                <MonacoEditor
                  height="100%"
                  defaultLanguage="python"
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  theme="vs-dark"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: 'on',
                    scrollBeyondLastLine: false,
                  }}
                />
              </div>
            )}

            <div className="mt-4 flex gap-3">
              <button
                onClick={handleRunCode}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  isYoung
                    ? 'bg-gradient-to-r from-green-400 to-teal-400 text-white shadow-lg hover:shadow-xl'
                    : 'bg-green-500 hover:bg-green-600 text-white shadow-lg'
                }`}
              >
                ▶️ Run Code
              </button>
              <button
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  isYoung
                    ? 'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
                    : 'bg-gray-500 hover:bg-gray-600 text-white'
                }`}
              >
                🗑️ Clear
              </button>
            </div>
          </div>

          <div className={`${
            isYoung
              ? 'bg-white border-4 border-purple-400 shadow-xl'
              : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
          } rounded-2xl p-6`}>
            <h2 className={`text-2xl font-bold mb-4 ${
              isYoung ? 'text-purple-800' : 'text-gray-900 dark:text-white'
            }`}>
              📺 Output
            </h2>
            
            <div className={`p-4 rounded-xl ${
              isYoung ? 'bg-gray-100' : 'bg-gray-900'
            } min-h-96 font-mono text-sm`}>
              <pre className={`${
                isYoung ? 'text-gray-800' : 'text-green-400'
              } whitespace-pre-wrap`}>
                {output || 'Click "Run Code" to see output...'}
              </pre>
            </div>

            <div className="mt-6 space-y-3">
              <h3 className={`font-semibold ${
                isYoung ? 'text-purple-800' : 'text-gray-900 dark:text-white'
              }`}>
                📚 Tutorials
              </h3>
              <div className="space-y-2">
                <button className={`w-full text-left p-3 rounded-lg transition-all ${
                  isYoung
                    ? 'bg-purple-50 hover:bg-purple-100 text-purple-700'
                    : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
                }`}>
                  🎯 Getting Started
                </button>
                <button className={`w-full text-left p-3 rounded-lg transition-all ${
                  isYoung
                    ? 'bg-purple-50 hover:bg-purple-100 text-purple-700'
                    : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
                }`}>
                  🔄 Loops & Logic
                </button>
                <button className={`w-full text-left p-3 rounded-lg transition-all ${
                  isYoung
                    ? 'bg-purple-50 hover:bg-purple-100 text-purple-700'
                    : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
                }`}>
                  🎮 Make a Game
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
