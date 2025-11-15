'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { useTheme } from '@/contexts/ThemeContext'

export default function Quizzes() {
  const { ageGroup } = useTheme()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)

  const isYoung = ageGroup === 'young'

  const quiz = {
    title: 'Electricity Basics',
    icon: '⚡',
    questions: [
      {
        question: 'What makes a light bulb glow?',
        options: ['Water', 'Electricity', 'Air', 'Magic'],
        correct: 1
      },
      {
        question: 'Which material conducts electricity?',
        options: ['Wood', 'Plastic', 'Copper wire', 'Rubber'],
        correct: 2
      },
      {
        question: 'What is a complete path for electricity called?',
        options: ['Circuit', 'Battery', 'Switch', 'Wire'],
        correct: 0
      },
      {
        question: 'What does a battery provide?',
        options: ['Light', 'Power/Energy', 'Heat', 'Sound'],
        correct: 1
      },
    ]
  }

  const handleAnswer = () => {
    if (selectedAnswer === quiz.questions[currentQuestion].correct) {
      setScore(score + 1)
    }
    
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
    } else {
      setQuizCompleted(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setQuizStarted(false)
    setQuizCompleted(false)
  }

  return (
    <div className={`min-h-screen ${
      isYoung 
        ? 'bg-gradient-to-br from-yellow-200 via-orange-200 to-red-200' 
        : 'bg-gray-50 dark:bg-gray-900'
    }`}>
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className={`text-4xl font-bold mb-2 ${
            isYoung 
              ? 'text-yellow-800 font-comic' 
              : 'text-gray-900 dark:text-white'
          }`}>
            📝 Quizzes & Challenges
          </h1>
          <p className={`text-lg ${
            isYoung ? 'text-yellow-600' : 'text-gray-600 dark:text-gray-400'
          }`}>
            Test your STEM knowledge!
          </p>
        </div>

        {!quizStarted ? (
          <div className={`${
            isYoung
              ? 'bg-white border-4 border-yellow-400 shadow-xl'
              : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
          } rounded-2xl p-8 text-center`}>
            <div className="text-8xl mb-6">{quiz.icon}</div>
            <h2 className={`text-3xl font-bold mb-4 ${
              isYoung ? 'text-yellow-800' : 'text-gray-900 dark:text-white'
            }`}>
              {quiz.title}
            </h2>
            <p className={`text-lg mb-6 ${
              isYoung ? 'text-yellow-600' : 'text-gray-600 dark:text-gray-400'
            }`}>
              {quiz.questions.length} questions • Test your knowledge!
            </p>
            <button
              onClick={() => setQuizStarted(true)}
              className={`px-8 py-4 rounded-xl font-bold text-xl transition-all ${
                isYoung
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:shadow-xl'
                  : 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg'
              }`}
            >
              🚀 Start Quiz
            </button>
          </div>
        ) : quizCompleted ? (
          <div className={`${
            isYoung
              ? 'bg-white border-4 border-yellow-400 shadow-xl'
              : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
          } rounded-2xl p-8 text-center`}>
            <div className="text-8xl mb-6">
              {score === quiz.questions.length ? '🏆' : score >= quiz.questions.length / 2 ? '🎉' : '💪'}
            </div>
            <h2 className={`text-3xl font-bold mb-4 ${
              isYoung ? 'text-yellow-800' : 'text-gray-900 dark:text-white'
            }`}>
              {score === quiz.questions.length 
                ? 'Perfect Score!' 
                : score >= quiz.questions.length / 2 
                ? 'Great Job!' 
                : 'Keep Practicing!'}
            </h2>
            <p className={`text-2xl mb-6 ${
              isYoung ? 'text-yellow-600' : 'text-gray-600 dark:text-gray-400'
            }`}>
              You scored {score} out of {quiz.questions.length}
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={resetQuiz}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  isYoung
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:shadow-lg'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                🔄 Try Again
              </button>
              <button
                onClick={() => window.location.href = '/lessons'}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  isYoung
                    ? 'bg-white border-2 border-yellow-400 text-yellow-700'
                    : 'bg-gray-500 hover:bg-gray-600 text-white'
                }`}
              >
                📚 Back to Lessons
              </button>
            </div>
          </div>
        ) : (
          <div className={`${
            isYoung
              ? 'bg-white border-4 border-yellow-400 shadow-xl'
              : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
          } rounded-2xl p-8`}>
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className={`text-sm font-semibold ${
                  isYoung ? 'text-yellow-600' : 'text-gray-600 dark:text-gray-400'
                }`}>
                  Question {currentQuestion + 1} of {quiz.questions.length}
                </span>
                <span className={`text-sm font-semibold ${
                  isYoung ? 'text-yellow-600' : 'text-gray-600 dark:text-gray-400'
                }`}>
                  Score: {score}
                </span>
              </div>
              <div className={`w-full h-2 rounded-full ${
                isYoung ? 'bg-yellow-100' : 'bg-gray-200 dark:bg-gray-700'
              }`}>
                <div
                  className={`h-full rounded-full transition-all ${
                    isYoung
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-400'
                      : 'bg-blue-500'
                  }`}
                  style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
                />
              </div>
            </div>

            <h3 className={`text-2xl font-bold mb-6 ${
              isYoung ? 'text-yellow-800' : 'text-gray-900 dark:text-white'
            }`}>
              {quiz.questions[currentQuestion].question}
            </h3>

            <div className="space-y-3 mb-6">
              {quiz.questions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedAnswer(idx)}
                  className={`w-full p-4 rounded-xl text-left font-semibold transition-all ${
                    selectedAnswer === idx
                      ? isYoung
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
                        : 'bg-blue-500 text-white shadow-lg'
                      : isYoung
                      ? 'bg-yellow-50 hover:bg-yellow-100 text-yellow-800 border-2 border-yellow-200'
                      : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}. {option}
                </button>
              ))}
            </div>

            <button
              onClick={handleAnswer}
              disabled={selectedAnswer === null}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                selectedAnswer === null
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : isYoung
                  ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white hover:shadow-xl'
                  : 'bg-green-500 hover:bg-green-600 text-white shadow-lg'
              }`}
            >
              {currentQuestion < quiz.questions.length - 1 ? 'Next Question →' : 'Finish Quiz ✓'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
