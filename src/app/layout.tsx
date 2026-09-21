'use client'
import { Inter } from 'next/font/google'
import './globals.css'
import { ProfileMenu } from '@/components/profile-menu'
import ChatDrawer from '@/components/chat-drawer'
import { NotificationCenter } from '@/components/notification-center'
import { Home, Users, Phone, FileText, Database, CheckSquare, List, Bell, ChevronDown, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { CallBannerProvider, useCallBanner } from '@/contexts/CallBannerContext'
import { CallBanner } from '@/components/call-banner'
import { ChatProvider } from '@/contexts/ChatContext'

const inter = Inter({ subsets: ['latin'] })

const workflows = [
  { name: 'All', path: '/tasks' },
  { name: 'eMortgage', path: '/tasks/emortgage' },
  { name: 'SBA Loan', path: '/tasks/sba-loan' },
  { name: 'Wealth Management', path: '/tasks/wealth-management' },
  { name: 'Insurance', path: '/tasks/insurance' },
]

const navItems = [
  { name: 'Home', icon: Home, path: '/' },
  { name: 'Contacts', icon: Users, path: '/contacts' },
  { name: 'Deskphone', icon: Phone, path: '/deskphone' },
  { name: 'eSign', icon: FileText, path: '/esign' },
  { name: 'CRM', icon: Database, path: '/crm' },
  { name: 'To-Dos', icon: List, path: '/todos' },
  { name: 'Notifications', icon: Bell, path: '/notifications' },
]

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { showCallBanner, phoneNumber, setShowCallBanner } = useCallBanner()
  const [isTasksOpen, setIsTasksOpen] = useState(true)
  const pathname = usePathname()
  
  // Check if we're on the meeting or join page
  const isMeetingPage = pathname === '/meeting' || pathname === '/meeting/join'

  // If on meeting or join page, render without sidebar and chat drawer
  if (isMeetingPage) {
    return (
      <div className="min-h-screen">
        {children}
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      {showCallBanner && (
        <CallBanner
          phoneNumber={phoneNumber || "+1 123 123 1234"}
          callType="Outgoing Voice Call"
          onAccept={() => setShowCallBanner(false)}
          onDecline={() => setShowCallBanner(false)}
          onClose={() => setShowCallBanner(false)}
        />
      )}
      <div className="w-64 bg-white border-r flex flex-col">
        <div className="p-4 border-b">
          <div className="text-[#2B4465] font-semibold text-xl">SOLUTION APP</div>
        </div>
        
        <nav className="flex-1 p-4">
          <div className="space-y-1">
            {/* Regular nav items before Tasks */}
            {navItems.slice(0, 5).map((item) => (
              <a key={item.name} href={item.path} className="flex items-center px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                <item.icon className="h-5 w-5 mr-3" />
                {item.name}
              </a>
            ))}

            {/* Tasks with submenu */}
            <div>
              <button
                onClick={() => setIsTasksOpen(!isTasksOpen)}
                className="w-full flex items-center justify-between px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg"
              >
                <div className="flex items-center">
                  <CheckSquare className="h-5 w-5 mr-3" />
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
                  <div className="px-4 py-2 text-xs font-medium text-gray-500">Workflows</div>
                  {workflows.map((workflow) => (
                    <a
                      key={workflow.name}
                      href={workflow.path}
                      className="flex items-center px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg"
                    >
                      <FileText className="h-4 w-4 mr-3 text-gray-400" />
                      {workflow.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Regular nav items after Tasks */}
            {navItems.slice(5).map((item) => (
              <a key={item.name} href={item.path} className="flex items-center px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                <item.icon className="h-5 w-5 mr-3" />
                {item.name}
              </a>
            ))}
          </div>
        </nav>

        <div className="mt-auto">
          <ProfileMenu
            name="Chaya Poltrik"
            role="Customer Relationship Manager"
            department="Finance"
            branch="Branch Title A"
            status="Available"
            Url="https://solutionapp/123"
            phoneNumber="+1-123-1231234"
            employeeId="MN09121332423"
          />
        </div>
      </div>
      <main className="flex-1 bg-[#F8FAFB] relative">
        {children}
        <ChatDrawer />
      </main>
    </div>
  )
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CallBannerProvider>
          <ChatProvider>
            <LayoutContent>{children}</LayoutContent>
          </ChatProvider>
        </CallBannerProvider>
      </body>
    </html>
  )
}
