'use client'

import React, { useState, useRef, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Eye,
  EyeOff,
  Loader2,
  ArrowLeft,
  KeyRound,
  MailCheck,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

type AuthStep = 'login' | 'verify' | 'forgot-password' | 'instructions-sent' | 'reset-password'

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Initialize step from query param if provided (e.g. ?step=reset-password)
  const stepParam = searchParams.get('step') as AuthStep | null
  const [currentStep, setCurrentStep] = useState<AuthStep>(stepParam || 'login')

  useEffect(() => {
    if (stepParam && ['login', 'verify', 'forgot-password', 'instructions-sent', 'reset-password'].includes(stepParam)) {
      setCurrentStep(stepParam)
    }
  }, [stepParam])

  // --- Login Form State ---
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // --- OTP Verification State ---
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', ''])
  const [timeLeft, setTimeLeft] = useState(59)
  const [isOtpSuccess, setIsOtpSuccess] = useState(false)
  const [resendStatus, setResendStatus] = useState<string | null>(null)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  // --- Reset Password State ---
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isResetSuccess, setIsResetSuccess] = useState(false)

  // OTP Countdown Timer
  useEffect(() => {
    if (currentStep !== 'verify' || timeLeft <= 0) return
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [currentStep, timeLeft])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // --- Handle Login Submission -> Transition to 2FA OTP ---
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      setIsLoading(false)
      setCurrentStep('verify')
      setTimeLeft(59)
      setDigits(['', '', '', '', '', ''])
    }, 500)
  }

  // --- OTP Input Handlers ---
  const handleOtpChange = (index: number, value: string) => {
    if (value && !/^\d+$/.test(value)) return

    const newDigits = [...digits]
    if (value.length > 1) {
      const pasted = value.slice(0, 6).split('')
      for (let i = 0; i < 6; i++) {
        newDigits[i] = pasted[i] || ''
      }
      setDigits(newDigits)
      inputRefs.current[Math.min(pasted.length, 5)]?.focus()
      return
    }

    newDigits[index] = value.slice(-1)
    setDigits(newDigits)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').trim()
    if (!/^\d+$/.test(pastedData)) return

    const pastedDigits = pastedData.slice(0, 6).split('')
    const newDigits = [...digits]
    pastedDigits.forEach((digit, idx) => {
      if (idx < 6) newDigits[idx] = digit
    })
    setDigits(newDigits)
    inputRefs.current[Math.min(pastedDigits.length, 5)]?.focus()
  }

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (digits.some((d) => d === '')) return

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsOtpSuccess(true)
      setTimeout(() => {
        router.push('/')
      }, 900)
    }, 700)
  }

  const handleResendOtp = () => {
    if (timeLeft > 0) return
    setTimeLeft(59)
    setDigits(['', '', '', '', '', ''])
    setResendStatus('A fresh verification code has been dispatched.')
    setTimeout(() => setResendStatus(null), 4000)
    inputRefs.current[0]?.focus()
  }

  // --- Forgot Password Submission ---
  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setCurrentStep('instructions-sent')
    }, 600)
  }

  // --- Reset Password Submission ---
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword
  const hasMinLength = newPassword.length >= 8

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!passwordsMatch || !hasMinLength) return

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsResetSuccess(true)
      setTimeout(() => {
        setIsResetSuccess(false)
        setNewPassword('')
        setConfirmPassword('')
        setCurrentStep('login')
      }, 1400)
    }, 700)
  }

  return (
    <div className="bg-white rounded-2xl border border-[#E2E7F0] shadow-xl p-8 sm:p-10 transition-all duration-300">
        {/* ============================================================ */}
        {/* 1. LOGIN VIEW                                                */}
        {/* ============================================================ */}
        {currentStep === 'login' && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#001A5B]">
                Login
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                Welcome back! Please enter your details to sign in.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-5">
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="login-email" className="text-sm font-medium text-gray-700">
                  Email
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 px-3.5 bg-slate-50/50 border-[#E2E7F0] rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#001A5B]/30 focus-visible:border-[#001A5B] transition-all"
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="login-password" className="text-sm font-medium text-gray-700">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password here"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 px-3.5 pr-11 bg-slate-50/50 border-[#E2E7F0] rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#001A5B]/30 focus-visible:border-[#001A5B] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember-me"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  />
                  <Label
                    htmlFor="remember-me"
                    className="text-xs sm:text-sm font-normal text-slate-600 cursor-pointer select-none"
                  >
                    Remember me
                  </Label>
                </div>

                {/* Clickable button that directly triggers the Password Reset / Forgot Password state */}
                <button
                  type="button"
                  onClick={() => setCurrentStep('forgot-password')}
                  className="text-xs sm:text-sm font-semibold text-[#001A5B] hover:text-[#000d2e] hover:underline underline-offset-4 transition-colors"
                >
                  Forgot my password
                </button>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-lg text-white font-medium rounded-lg shadow-sm transition-all active:scale-[0.99] mt-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Logging in...
                  </>
                ) : (
                  'Login'
                )}
              </Button>
            </form>
          </div>
        )}

        {/* ============================================================ */}
        {/* 2. VERIFY OTP CODE VIEW                                      */}
        {/* ============================================================ */}
        {currentStep === 'verify' && (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#001A5B]">
                Verify Security Code
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
                We have sent a 6-digit code to your registered email{' '}
                <span className="font-semibold text-slate-700">{email || 'your email'}</span>. Please enter it below to complete login.
              </p>
            </div>

            <form onSubmit={handleOtpSubmit} className="space-y-6">
              {/* 6 Digit Inputs */}
              <div className="flex items-center justify-between gap-2 sm:gap-2.5">
                {digits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el
                    }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    onPaste={handleOtpPaste}
                    autoFocus={idx === 0}
                    className="w-11 sm:w-13 h-12 sm:h-14 text-center text-lg sm:text-xl font-semibold bg-slate-50 border border-[#E2E7F0] rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#001A5B]/30 focus:border-[#001A5B] transition-all"
                  />
                ))}
              </div>

              {/* Countdown Timer & Resend Status */}
              <div className="text-center space-y-1">
                <p className="text-xs sm:text-sm text-slate-500">
                  Code expires in:{' '}
                  <span className={`font-mono font-medium ${timeLeft < 10 ? 'text-rose-600' : 'text-slate-700'}`}>
                    {formatTime(timeLeft)}
                  </span>
                </p>
                {resendStatus && (
                  <p className="text-xs text-emerald-600 font-medium">
                    {resendStatus}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={digits.some((d) => d === '') || isLoading || isOtpSuccess}
                className="w-full h-11 bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-lg text-white font-medium rounded-lg shadow-sm transition-all active:scale-[0.99] disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Verifying...
                  </>
                ) : isOtpSuccess ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2 text-emerald-300" />
                    Success! Redirecting to Dashboard...
                  </>
                ) : (
                  'Submit'
                )}
              </Button>

              {/* Resend Code Link */}
              <div className="text-center pt-1">
                <p className="text-xs sm:text-sm text-slate-500">
                  Haven&apos;t received any code yet?{' '}
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={timeLeft > 0}
                    className={`font-semibold transition-colors underline-offset-4 ${
                      timeLeft > 0
                        ? 'text-slate-400 cursor-not-allowed'
                        : 'text-[#001A5B] hover:text-[#000d2e] hover:underline'
                    }`}
                  >
                    Resend
                  </button>
                </p>
              </div>

              {/* Back to Credentials */}
              <div className="text-center pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCurrentStep('login')}
                  className="inline-flex items-center text-xs font-medium text-slate-500 hover:text-[#001A5B] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5 mr-1" />
                  Back to login credentials
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ============================================================ */}
        {/* 3. FORGOT PASSWORD VIEW                                      */}
        {/* ============================================================ */}
        {currentStep === 'forgot-password' && (
          <div className="animate-fade-in">
            {/* Lock/Key Badge */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 shadow-sm">
                <KeyRound className="w-7 h-7" />
              </div>
            </div>

            <div className="text-center mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#001A5B]">
                Forgot your password?
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
                Please enter your email below and we will send you instructions to reset your password.
              </p>
            </div>

            <form onSubmit={handleForgotSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="forgot-email" className="text-sm font-medium text-gray-700">
                  Email
                </Label>
                <Input
                  id="forgot-email"
                  type="email"
                  placeholder="Enter your email here"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 px-3.5 bg-slate-50/50 border-[#E2E7F0] rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#001A5B]/30 focus-visible:border-[#001A5B] transition-all"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-lg text-white font-medium rounded-lg shadow-sm transition-all active:scale-[0.99] mt-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Sending instructions...
                  </>
                ) : (
                  'Submit'
                )}
              </Button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep('login')}
                  className="inline-flex items-center text-xs sm:text-sm font-medium text-slate-600 hover:text-[#001A5B] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5 mr-1.5" />
                  Return to login
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ============================================================ */}
        {/* 4. INSTRUCTIONS SENT VIEW                                    */}
        {/* ============================================================ */}
        {currentStep === 'instructions-sent' && (
          <div className="animate-fade-in text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm">
                <MailCheck className="w-8 h-8" />
              </div>
            </div>

            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#001A5B]">
                Instructions sent to your email!
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
                We have sent the password reset instructions to{' '}
                <span className="font-semibold text-slate-700">{email || 'your email'}</span>. Please check your inbox and click the reset link.
              </p>
            </div>

            <div className="space-y-4">
              {/* Direct interactive transition to Create New Password */}
              <Button
                onClick={() => setCurrentStep('reset-password')}
                className="w-full h-11 bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-lg text-white font-medium rounded-lg shadow-sm transition-all active:scale-[0.99] flex items-center justify-center gap-2"
              >
                <span>Continue to Create New Password</span>
                <ArrowRight className="h-4 w-4" />
              </Button>

              <p className="text-xs text-slate-500">
                Didn&apos;t receive an email?{' '}
                <button
                  type="button"
                  onClick={() => setCurrentStep('forgot-password')}
                  className="font-medium text-[#001A5B] hover:underline"
                >
                  Try a different email
                </button>
              </p>

              <div className="pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCurrentStep('login')}
                  className="inline-flex items-center text-xs sm:text-sm font-medium text-slate-600 hover:text-[#001A5B] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5 mr-1.5" />
                  Return to login
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 5. CREATE NEW PASSWORD VIEW                                  */}
        {/* ============================================================ */}
        {currentStep === 'reset-password' && (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#001A5B]">
                Create new password
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
                Please enter your new password below. Ensure it is at least 8 characters long.
              </p>
            </div>

            {isResetSuccess ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="text-lg font-semibold text-[#001A5B]">Password Reset Successfully!</h2>
                <p className="text-xs text-slate-500">Returning you to the login screen...</p>
              </div>
            ) : (
              <form onSubmit={handleResetSubmit} className="space-y-5">
                {/* New Password */}
                <div className="space-y-2">
                  <Label htmlFor="step-new-pass" className="text-sm font-medium text-gray-700">
                    Enter new password
                  </Label>
                  <div className="relative">
                    <Input
                      id="step-new-pass"
                      type={showNewPassword ? 'text' : 'password'}
                      placeholder="Enter your password here"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      className="h-11 px-3.5 pr-11 bg-slate-50/50 border-[#E2E7F0] rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#001A5B]/30 focus-visible:border-[#001A5B] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1 transition-colors"
                    >
                      {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="step-confirm-pass" className="text-sm font-medium text-gray-700">
                    Re-enter new password
                  </Label>
                  <div className="relative">
                    <Input
                      id="step-confirm-pass"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Re-enter your password here"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="h-11 px-3.5 pr-11 bg-slate-50/50 border-[#E2E7F0] rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#001A5B]/30 focus-visible:border-[#001A5B] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1 transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Validation Badges */}
                <div className="p-3 bg-slate-50 rounded-lg border border-[#E2E7F0] text-xs space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${hasMinLength ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                    <span className={hasMinLength ? 'text-emerald-700 font-medium' : 'text-slate-500'}>
                      At least 8 characters
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${passwordsMatch ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                    <span className={passwordsMatch ? 'text-emerald-700 font-medium' : 'text-slate-500'}>
                      Passwords match
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={!passwordsMatch || !hasMinLength || isLoading}
                  className="w-full h-11 bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-lg text-white font-medium rounded-lg shadow-sm transition-all active:scale-[0.99] mt-2 disabled:opacity-50"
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

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep('login')}
                    className="inline-flex items-center text-xs sm:text-sm font-medium text-slate-600 hover:text-[#001A5B] transition-colors"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 mr-1.5" />
                    Return to login
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="bg-white rounded-2xl p-10 text-center text-sm text-slate-500">Loading...</div>}>
      <LoginContent />
    </Suspense>
  )
}
