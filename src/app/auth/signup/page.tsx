'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

export default function SignupPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const passwordsMatch = !confirmPassword || password === confirmPassword

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreeTerms || password !== confirmPassword) return

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      router.push('/auth/login?step=verify')
    }, 600)
  }

  return (
    <div className="bg-white rounded-2xl border border-[#E2E7F0] shadow-xl p-8 sm:p-10 transition-all">
      <div className="text-center mb-7">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#001A5B]">
          Create an account
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-2">
          Start streamlining your customer intent with ConvergentAI.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <Label htmlFor="fullname" className="text-sm font-medium text-gray-700">
            Full Name
          </Label>
          <Input
            id="fullname"
            type="text"
            placeholder="John Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="h-10 px-3.5 bg-slate-50/50 border-[#E2E7F0] rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#001A5B]/30 focus-visible:border-[#001A5B] transition-all"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-sm font-medium text-gray-700">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-10 px-3.5 bg-slate-50/50 border-[#E2E7F0] rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#001A5B]/30 focus-visible:border-[#001A5B] transition-all"
          />
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <Label htmlFor="password" className="text-sm font-medium text-gray-700">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              className="h-10 px-3.5 pr-11 bg-slate-50/50 border-[#E2E7F0] rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#001A5B]/30 focus-visible:border-[#001A5B] transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1 transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Re-enter Password */}
        <div className="space-y-1.5">
          <Label htmlFor="confirm-password" className="text-sm font-medium text-gray-700">
            Re-enter Password
          </Label>
          <div className="relative">
            <Input
              id="confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              className={`h-10 px-3.5 pr-11 bg-slate-50/50 border rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 transition-all ${
                !passwordsMatch
                  ? 'border-rose-400 focus-visible:ring-rose-400 focus-visible:border-rose-400'
                  : 'border-[#E2E7F0] focus-visible:ring-[#001A5B]/30 focus-visible:border-[#001A5B]'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1 transition-colors"
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
              {showConfirmPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {!passwordsMatch && (
            <p className="text-xs text-rose-500 font-medium pt-0.5">
              Passwords do not match
            </p>
          )}
        </div>

        {/* Terms Agreement Checkbox */}
        <div className="flex items-start space-x-2 pt-1">
          <Checkbox
            id="terms"
            checked={agreeTerms}
            onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
            className="mt-0.5"
          />
          <Label
            htmlFor="terms"
            className="text-xs text-slate-600 cursor-pointer select-none leading-relaxed"
          >
            I agree to the{' '}
            <span className="text-[#001A5B] font-medium hover:underline">Terms of Service</span>{' '}
            and{' '}
            <span className="text-[#001A5B] font-medium hover:underline">Privacy Policy</span>.
          </Label>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={!agreeTerms || password !== confirmPassword || isLoading}
          className="w-full h-11 bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-lg text-white font-medium rounded-lg shadow-sm transition-all active:scale-[0.99] mt-2 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Creating account...
            </>
          ) : (
            'Sign Up'
          )}
        </Button>
      </form>
    </div>
  )
}
