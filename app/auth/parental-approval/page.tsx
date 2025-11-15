'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ParentalApproval() {
  const [parentEmail, setParentEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">👨‍👩‍👧‍👦</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Parental Approval</h1>
          <p className="text-gray-600">We need your parent's permission to continue</p>
        </div>

        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-800">
                ℹ️ Since you're under 13, we need a parent or guardian to approve your account for your safety.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Parent's Email Address
              </label>
              <input
                type="email"
                value={parentEmail}
                onChange={(e) => setParentEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="parent@email.com"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all"
            >
              Send Approval Request
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                Approval Request Sent!
              </h3>
              <p className="text-sm text-green-700">
                We've sent an approval request to {parentEmail}. Your parent will receive an email with instructions to approve your account.
              </p>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                ⏳ Once your parent approves, you'll receive an email and can start using Invent-Atlas!
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link href="/auth/signin" className="text-orange-600 hover:text-orange-700 font-medium">
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  )
}
