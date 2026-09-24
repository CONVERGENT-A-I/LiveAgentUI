'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isSignupPage = pathname === '/auth/signup'

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFB] text-slate-800 antialiased selection:bg-[#2B4465]/10 selection:text-[#2B4465]">
      {/* Top Navigation Header */}
      <header className="w-full bg-white/95 backdrop-blur-sm border-b border-slate-200/80 px-6 sm:px-12 py-4 flex items-center justify-between sticky top-0 z-30 transition-all">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <Image
            src="/ConvergentAI_logo_package/ConvergentAI_primary_logo.svg"
            alt="ConvergentAI"
            width={180}
            height={32}
            priority
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </Link>

        <div className="text-xs sm:text-sm">
          {isSignupPage ? (
            <p className="text-slate-600">
              Already have an account?{' '}
              <Link
                href="/auth/login"
                className="font-semibold text-[#2B4465] hover:text-[#1a2a3f] underline-offset-4 hover:underline transition-colors"
              >
                Log in here
              </Link>
            </p>
          ) : (
            <p className="text-slate-600">
              Don&apos;t have an account?{' '}
              <Link
                href="/auth/signup"
                className="font-semibold text-[#2B4465] hover:text-[#1a2a3f] underline-offset-4 hover:underline transition-colors"
              >
                Sign up here
              </Link>
            </p>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8 relative">
        {/* Subtle decorative background glow */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
          <div className="w-[500px] h-[500px] bg-gradient-to-tr from-[#2B4465]/5 via-blue-50/20 to-transparent rounded-full blur-3xl opacity-70" />
        </div>

        <div className="w-full max-w-[440px] relative z-10">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-5 text-center text-xs text-slate-500 border-t border-slate-200/60 bg-white/50 backdrop-blur-sm">
        <p>ConvergentAI © 2026 All Rights Reserved</p>
      </footer>
    </div>
  )
}
