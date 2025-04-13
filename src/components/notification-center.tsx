"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Bell } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface Notification {
  id: string
  type: 'scheduling' | 'todo' | 'esign' | 'other'
  icon: JSX.Element
  title: string
  message: string
  time: string
  isNew?: boolean
}

const notifications: Notification[] = [
  {
    id: '1',
    type: 'scheduling',
    icon: <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-blue-600">📅</div>,
    title: 'Mike Males scheduled a video call',
    message: 'with you at Jun. 18th, 2022',
    time: '2 mins ago',
    isNew: true
  },
  {
    id: '2',
    type: 'todo',
    icon: <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center text-purple-600">📋</div>,
    title: 'Selena Mills commented on a To-Do',
    message: 'Prepare documents for John Adel',
    time: '1 hour ago',
    isNew: true
  },
  {
    id: '3',
    type: 'esign',
    icon: <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center text-green-600">📝</div>,
    title: 'Andrew Loos completed the eSigned of documents',
    message: 'via eSign portal',
    time: '3 hours ago',
    isNew: true
  },
  {
    id: '4',
    type: 'scheduling',
    icon: <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-blue-600">📅</div>,
    title: 'Mike Males scheduled a video call',
    message: 'with you at Jun. 18th, 2022',
    time: '5 hours ago'
  },
  {
    id: '5',
    type: 'todo',
    icon: <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center text-purple-600">📋</div>,
    title: 'Selena Mills commented on a To-Do',
    message: 'Prepare documents for John Adel',
    time: '1 day ago'
  }
]

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'scheduling', label: 'Scheduling', count: 2 },
  { id: 'todos', label: 'To-Dos', count: 1 },
  { id: 'category', label: 'Category' },
  { id: 'category2', label: 'Category' }
]

export function NotificationCenter() {
  const [activeTab, setActiveTab] = useState('all')
  const [isOpen, setIsOpen] = useState(false)

  const filteredNotifications = notifications.filter(notification => 
    activeTab === 'all' || notification.type === activeTab
  )

  const unreadCount = notifications.filter(n => n.isNew).length

  const handleMarkAllAsRead = () => {
    // Add logic to mark all as read
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative"
          onClick={() => setIsOpen(true)}
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[450px] p-0">
        <SheetHeader className="p-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <SheetTitle>Notifications</SheetTitle>
              <span className="text-sm text-gray-500">{unreadCount} new notifications</span>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleMarkAllAsRead}
            >
              Mark All As Read
            </Button>
          </div>
        </SheetHeader>
        <div className="border-b">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-4 py-2 text-sm font-medium relative whitespace-nowrap",
                  activeTab === tab.id
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                )}
              >
                {tab.label}
                {tab.count && (
                  <span className="ml-1 bg-red-100 text-red-600 text-xs rounded-full px-1.5">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-y-auto max-h-[calc(100vh-150px)]">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={cn(
                "p-4 border-b flex items-start space-x-3 hover:bg-gray-50",
                notification.isNew && "bg-blue-50/50"
              )}
            >
              {notification.icon}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{notification.title}</p>
                    <p className="text-sm text-gray-500">{notification.message}</p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                    {notification.time}
                  </span>
                </div>
              </div>
              {notification.isNew && (
                <span className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
} 