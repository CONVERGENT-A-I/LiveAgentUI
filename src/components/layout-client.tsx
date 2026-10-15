'use client'

import { ProfileMenu } from '@/components/profile-menu'
import ChatDrawer from '@/components/chat-drawer'
import { Home, Users, Phone, FileText, Database, CheckSquare, List, Bell, ChevronDown, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { CallBannerProvider, useCallBanner } from '@/contexts/CallBannerContext'
import { CallBanner } from '@/components/call-banner'
import { ChatProvider } from '@/contexts/ChatContext'
import Image from 'next/image'
import { suppressExtensionHydrationWarnings } from '@/lib/suppressHydrationWarning'

const workflows = [
  { name: 'All', path: '/tasks' },
  { name: 'eMortgage', path: '/tasks/emortgage' },
  { name: 'SBA Loan', path: '/tasks/sba-loan' },
  { name: 'Wealth Management', path: '/tasks/wealth-management' },
  { name: 'Insurance', path: '/tasks/insurance' },
]

const navItems = [
  { name: 'Home', icon: Home, path: '/', color: 'text-blue-600' },
  { name: 'Contacts', icon: Users, path: '/contacts', color: 'text-purple-600' },
  { name: 'Deskphone', icon: Phone, path: '/deskphone', color: 'text-green-600' },
  { name: 'eSign', icon: FileText, path: '/esign', color: 'text-orange-600' },
  { name: 'CRM', icon: Database, path: '/crm', color: 'text-indigo-600' },
  { name: 'To-Dos', icon: List, path: '/todos', color: 'text-pink-600' },
  { name: 'Notifications', icon: Bell, path: '/notifications', color: 'text-red-600' },
]

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { showCallBanner, phoneNumber, currentCallDetails, setShowCallBanner } = useCallBanner()
  const [isTasksOpen, setIsTasksOpen] = useState(true)
  const pathname = usePathname()
  
  // Suppress hydration warnings from browser extensions
  useEffect(() => {
    suppressExtensionHydrationWarnings()
  }, [])
  
  // Check if we're on the meeting, join page, or auth pages
  const isMeetingPage = pathname === '/meeting' || pathname === '/meeting/join'
  const isAuthPage = pathname?.startsWith('/auth')

  // If on meeting, join, or auth page, render without sidebar and chat drawer
  if (isMeetingPage || isAuthPage) {
    return (
      <div className="min-h-screen">
        {children}
      </div>
    )
  }

  const isActive = (path: string) => pathname === path

  return (
    <div className="min-h-screen flex">
      {showCallBanner && (
        <CallBanner
          name={currentCallDetails?.name}
          phoneNumber={currentCallDetails?.phoneNumber || phoneNumber || "+1 123 123 1234"}
          callType={currentCallDetails?.callType || "Outgoing Voice Call"}
          onAccept={() => setShowCallBanner(false)}
          onDecline={() => setShowCallBanner(false)}
          onEnd={() => setShowCallBanner(false)}
          onClose={() => setShowCallBanner(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-br from-[#001A5B] to-[#000d2e] border-r border-[#000d2e] flex flex-col h-screen sticky top-0 z-40">
        {/* Logo */}
        <div className="p-6 border-b border-white/10 flex items-center justify-center flex-shrink-0">
          <a href="/" className="flex items-center w-full">
            <Image
              src="/ConvergentAI_logo_package/ConvergentAI_primary_logo_reverse.svg"
              alt="ConvergentAI"
              width={220}
              height={40}
              priority
              className="w-full h-auto"
            />
          </a>
        </div>
        
        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-1">
            {/* Regular nav items before Tasks */}
            {navItems.slice(0, 5).map((item) => {
              const active = isActive(item.path)
              return (
                <a 
                  key={item.name} 
                  href={item.path} 
                  className={`group flex items-center px-4 py-2.5 text-sm rounded-lg transition-all duration-200 relative ${
                    active 
                      ? 'bg-white/10 text-white font-medium' 
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {active && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
                  )}
                  <item.icon className={`h-5 w-5 mr-3 transition-colors ${
                    active ? 'text-white' : 'text-white/70 group-hover:text-white'
                  }`} />
                  {item.name}
                </a>
              )
            })}

            {/* Tasks with submenu */}
            <div>
              <button
                onClick={() => setIsTasksOpen(!isTasksOpen)}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white rounded-lg transition-all"
              >
                <div className="flex items-center">
                  <CheckSquare className="h-5 w-5 mr-3 text-white/70" />
                  Tasks
                </div>
                {isTasksOpen ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </button>
              
              {/* Workflows submenu */}
              {isTasksOpen && (
                <div className="ml-4 mt-1 space-y-1">
                  <div className="px-4 py-2 text-xs font-medium text-white/50">Workflows</div>
                  {workflows.map((workflow) => (
                    <a
                      key={workflow.name}
                      href={workflow.path}
                      className="flex items-center px-4 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white rounded-lg transition-colors"
                    >
                      <FileText className="h-4 w-4 mr-3 text-white/50" />
                      {workflow.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Regular nav items after Tasks */}
            {navItems.slice(5).map((item) => {
              const active = isActive(item.path)
              return (
                <a 
                  key={item.name} 
                  href={item.path} 
                  className={`group flex items-center px-4 py-2.5 text-sm rounded-lg transition-all duration-200 relative ${
                    active 
                      ? 'bg-white/10 text-white font-medium' 
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {active && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
                  )}
                  <item.icon className={`h-5 w-5 mr-3 transition-colors ${
                    active ? 'text-white' : 'text-white/70 group-hover:text-white'
                  }`} />
                  {item.name}
                </a>
              )
            })}
          </div>
        </nav>

        <div className="flex-shrink-0">
          <ProfileMenu
            name="Chaya Poltrik"
            role="Customer Relationship Manager"
            department="Finance"
            branch="Branch Title A"
            status="Available"
            Url="https://convergentai.com/123"
            phoneNumber="+1-123-1231234"
            employeeId="MN09121332423"
          />
        </div>
      </div>
      
      <main className="flex-1 bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50 relative">
        {children}
        <ChatDrawer />
      </main>
    </div>
  )
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <CallBannerProvider>
      <ChatProvider>
        <LayoutContent>{children}</LayoutContent>
      </ChatProvider>
    </CallBannerProvider>
  )
}
