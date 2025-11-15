'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { useTheme } from '@/contexts/ThemeContext'

export default function Community() {
  const { ageGroup } = useTheme()
  const [showNewPost, setShowNewPost] = useState(false)

  const isYoung = ageGroup === 'young'

  const posts = [
    {
      id: 1,
      author: 'Sarah K.',
      age: 12,
      avatar: '👧',
      title: 'My First Robot!',
      content: 'I just built my first line-following robot! It took me 3 hours but it works perfectly! 🤖',
      image: '🤖',
      likes: 24,
      comments: 8,
      time: '2 hours ago',
      category: 'Robotics'
    },
    {
      id: 2,
      author: 'Alex M.',
      age: 15,
      avatar: '👦',
      title: 'Cool LED Project',
      content: 'Check out my RGB LED cube! Used Arduino and 64 LEDs. Code available on request!',
      image: '💡',
      likes: 42,
      comments: 15,
      time: '5 hours ago',
      category: 'Electronics'
    },
    {
      id: 3,
      author: 'Emma L.',
      age: 10,
      avatar: '👧',
      title: 'Paper Circuit Card',
      content: 'Made a birthday card with lights for my mom! She loved it! ✨',
      image: '🎨',
      likes: 18,
      comments: 5,
      time: '1 day ago',
      category: 'Crafts'
    },
    {
      id: 4,
      author: 'Jake P.',
      age: 14,
      avatar: '👦',
      title: 'Python Game',
      content: 'Created a simple snake game in Python! Learning game development is so fun!',
      image: '🐍',
      likes: 31,
      comments: 12,
      time: '2 days ago',
      category: 'Coding'
    },
  ]

  return (
    <div className={`min-h-screen ${
      isYoung 
        ? 'bg-gradient-to-br from-pink-200 via-rose-200 to-purple-200' 
        : 'bg-gray-50 dark:bg-gray-900'
    }`}>
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className={`text-4xl font-bold mb-2 ${
              isYoung 
                ? 'text-pink-800 font-comic' 
                : 'text-gray-900 dark:text-white'
            }`}>
              👥 Community
            </h1>
            <p className={`text-lg ${
              isYoung ? 'text-pink-600' : 'text-gray-600 dark:text-gray-400'
            }`}>
              Share your projects and ideas
            </p>
          </div>
          <button
            onClick={() => setShowNewPost(!showNewPost)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              isYoung
                ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:shadow-lg'
                : 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg'
            }`}
          >
            ✏️ New Post
          </button>
        </div>

        {showNewPost && (
          <div className={`${
            isYoung
              ? 'bg-white border-4 border-pink-400 shadow-xl'
              : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
          } rounded-2xl p-6 mb-6`}>
            <h3 className={`text-xl font-bold mb-4 ${
              isYoung ? 'text-pink-800' : 'text-gray-900 dark:text-white'
            }`}>
              Create New Post
            </h3>
            <input
              type="text"
              placeholder="Post title..."
              className={`w-full px-4 py-3 rounded-lg mb-3 ${
                isYoung
                  ? 'border-2 border-pink-300 focus:border-pink-500'
                  : 'border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white'
              } focus:outline-none focus:ring-2 focus:ring-pink-500`}
            />
            <textarea
              placeholder="Share your project or idea..."
              rows={4}
              className={`w-full px-4 py-3 rounded-lg mb-3 ${
                isYoung
                  ? 'border-2 border-pink-300 focus:border-pink-500'
                  : 'border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white'
              } focus:outline-none focus:ring-2 focus:ring-pink-500`}
            />
            <div className="flex gap-3">
              <button className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                isYoung
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:shadow-lg'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}>
                📤 Post
              </button>
              <button
                onClick={() => setShowNewPost(false)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  isYoung
                    ? 'bg-gray-300 text-gray-700'
                    : 'bg-gray-500 hover:bg-gray-600 text-white'
                }`}
              >
                Cancel
              </button>
            </div>
            <p className={`text-xs mt-3 ${
              isYoung ? 'text-pink-600' : 'text-gray-500 dark:text-gray-400'
            }`}>
              ⚠️ All posts are reviewed before publishing to keep our community safe
            </p>
          </div>
        )}

        <div className="space-y-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className={`${
                isYoung
                  ? 'bg-white border-4 border-pink-400 shadow-xl'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
              } rounded-2xl p-6 hover:shadow-2xl transition-all`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl">{post.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`font-bold ${
                      isYoung ? 'text-pink-800' : 'text-gray-900 dark:text-white'
                    }`}>
                      {post.author}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      isYoung
                        ? 'bg-pink-100 text-pink-700'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    }`}>
                      Age {post.age}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      isYoung
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                    }`}>
                      {post.category}
                    </span>
                  </div>
                  <p className={`text-sm ${
                    isYoung ? 'text-pink-600' : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    {post.time}
                  </p>
                </div>
              </div>

              <h4 className={`text-xl font-bold mb-2 ${
                isYoung ? 'text-pink-800' : 'text-gray-900 dark:text-white'
              }`}>
                {post.title}
              </h4>
              
              <p className={`mb-4 ${
                isYoung ? 'text-gray-700' : 'text-gray-700 dark:text-gray-300'
              }`}>
                {post.content}
              </p>

              <div className={`${
                isYoung ? 'bg-pink-50' : 'bg-gray-50 dark:bg-gray-700'
              } rounded-xl p-8 mb-4 text-center`}>
                <div className="text-6xl">{post.image}</div>
              </div>

              <div className="flex items-center gap-4">
                <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isYoung
                    ? 'bg-pink-100 hover:bg-pink-200 text-pink-700'
                    : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
                }`}>
                  ❤️ {post.likes}
                </button>
                <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isYoung
                    ? 'bg-pink-100 hover:bg-pink-200 text-pink-700'
                    : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
                }`}>
                  💬 {post.comments}
                </button>
                <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isYoung
                    ? 'bg-pink-100 hover:bg-pink-200 text-pink-700'
                    : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
                }`}>
                  🔗 Share
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
