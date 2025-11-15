'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type AgeGroup = 'young' | 'teen'

interface ThemeContextType {
  ageGroup: AgeGroup
  setAgeGroup: (group: AgeGroup) => void
  isDark: boolean
  toggleDark: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('teen')
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('ageGroup')
    if (stored === 'young' || stored === 'teen') {
      setAgeGroup(stored)
    }
    
    const darkMode = localStorage.getItem('darkMode') === 'true'
    setIsDark(darkMode)
    if (darkMode) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const handleSetAgeGroup = (group: AgeGroup) => {
    setAgeGroup(group)
    localStorage.setItem('ageGroup', group)
  }

  const toggleDark = () => {
    setIsDark(!isDark)
    localStorage.setItem('darkMode', (!isDark).toString())
    document.documentElement.classList.toggle('dark')
  }

  return (
    <ThemeContext.Provider value={{ ageGroup, setAgeGroup: handleSetAgeGroup, isDark, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
