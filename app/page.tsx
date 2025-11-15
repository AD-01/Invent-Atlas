'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    router.push('/auth/signin')
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-500">
      <div className="text-center text-white">
        <div className="text-6xl mb-4 animate-bounce">🚀</div>
        <h1 className="text-4xl font-bold mb-2">Invent-Atlas</h1>
        <p className="text-xl">Loading your STEM adventure...</p>
      </div>
    </div>
  )
}
