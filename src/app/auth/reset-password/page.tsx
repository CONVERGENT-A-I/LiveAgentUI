'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, CheckCircle2, ArrowLeft, Loader2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword
  const hasMinLength = newPassword.length >= 8

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!passwordsMatch || !hasMinLength) return

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsSuccess(true)
      setTimeout(() => {
        router.push('/auth/login')
      }, 1500)
    }, 700)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.06)] p-8 sm:p-10 transition-all">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Create new password
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
          Please enter your new password below. Ensure it is at least 8 characters long.
        </p>
      </div>

      {isSuccess ? (
        <div className="text-center py-6 space-y-4 animate-fade-in">
          <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900">Password Reset Successfully!</h2>
          <p className="text-xs text-slate-500">Redirecting to login page...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* New Password */}
          <div className="space-y-2">
            <Label htmlFor="new-password" className="text-sm font-medium text-slate-700">
              Enter new password
            </Label>
            <div className="relative">
              <Input
                id="new-password"
                type={showNewPassword ? 'text' : 'password'}
                placeholder="Enter your password here"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="h-11 px-3.5 pr-11 bg-slate-50/50 border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#2B4465] focus-visible:border-[#2B4465] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1 transition-colors"
                aria-label={showNewPassword ? 'Hide password' : 'Show password'}
              >
                {showNewPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Confirm New Password */}
          <div className="space-y-2">
            <Label htmlFor="confirm-password" className="text-sm font-medium text-slate-700">
              Re-enter new password
            </Label>
            <div className="relative">
              <Input
                id="confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Re-enter your password here"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="h-11 px-3.5 pr-11 bg-slate-50/50 border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#2B4465] focus-visible:border-[#2B4465] transition-all"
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
          </div>

          {/* Validation Feedback Indicators */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-xs space-y-1.5">
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${hasMinLength ? 'bg-emerald-500' : 'bg-slate-300'}`} />
              <span className={hasMinLength ? 'text-emerald-700 font-medium' : 'text-slate-500'}>
                At least 8 characters
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${passwordsMatch ? 'bg-emerald-500' : 'bg-slate-300'}`} />
              <span className={passwordsMatch ? 'text-emerald-700 font-medium' : 'text-slate-500'}>
                Passwords must match
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!passwordsMatch || !hasMinLength || isLoading}
            className="w-full h-11 bg-[#2B4465] hover:bg-[#1a2a3f] text-white font-medium rounded-lg shadow-sm transition-all active:scale-[0.99] mt-2 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Updating password...
              </>
            ) : (
              'Submit'
            )}
          </Button>

          {/* Return to Login */}
          <div className="text-center pt-2">
            <Link
              href="/auth/login"
              className="inline-flex items-center text-xs sm:text-sm font-medium text-slate-600 hover:text-[#2B4465] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 mr-1.5" />
              Return to login
            </Link>
          </div>
        </form>
      )}
    </div>
  )
}
