import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAgeGroup(age: number): 'young' | 'teen' {
  return age < 13 ? 'young' : 'teen'
}

export function sanitizeInput(input: string): string {
  return input.replace(/[<>]/g, '')
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}
