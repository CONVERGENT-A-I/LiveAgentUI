import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ClientLayout } from '@/components/layout-client'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ConvergentAI',
  description: 'ConvergentAI helps banks, credit unions, and mortgage lenders turn customer intent into action with 24/7 support.',
  icons: {
    icon: '/ConvergentAI_logo_package/favicon.ico',
    shortcut: '/ConvergentAI_logo_package/ConvergentAI_favicon_32x32.png',
    apple: '/ConvergentAI_logo_package/ConvergentAI_favicon_180x180.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
