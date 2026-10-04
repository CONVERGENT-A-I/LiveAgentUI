'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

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
    icon: <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">📅</div>,
    title: 'Mike Males scheduled a video call',
    message: 'with you at Jun. 18th, 2022',
    time: '2 mins ago',
    isNew: true
  },
  {
    id: '2',
    type: 'todo',
    icon: <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">📋</div>,
    title: 'Selena Mills commented on a To-Do',
    message: 'Prepare documents for John Adel',
    time: '1 hour ago',
    isNew: true
  },
  {
    id: '3',
    type: 'esign',
    icon: <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">📝</div>,
    title: 'Andrew Loos completed the eSigned of documents',
    message: 'via eSign portal',
    time: '3 hours ago',
    isNew: true
  },
  {
    id: '4',
    type: 'scheduling',
    icon: <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">📅</div>,
    title: 'Mike Males scheduled a video call',
    message: 'with you at Jun. 18th, 2022',
    time: '5 hours ago'
  },
  {
    id: '5',
    type: 'todo',
    icon: <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">📋</div>,
    title: 'Selena Mills commented on a To-Do',
    message: 'Prepare documents for John Adel',
    time: '1 day ago'
  }
]

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'scheduling', label: 'Scheduling', count: 2 },
  { id: 'todo', label: 'To-Dos', count: 1 },
  { id: 'category', label: 'Category' },
  { id: 'category2', label: 'Category' }
]

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState('all')

  const filteredNotifications = notifications.filter(notification => 
    activeTab === 'all' || notification.type === activeTab
  )

  const unreadCount = notifications.filter(n => n.isNew).length

  const handleMarkAllAsRead = () => {
    // Add logic to mark all as read
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Notifications</h1>
            <p className="text-sm text-gray-500 mt-1">{unreadCount} new notifications</p>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleMarkAllAsRead}
            className="border-[#E2E7F0] text-[#001A5B] hover:bg-[#001A5B] hover:text-white hover:border-[#001A5B] transition-colors"
          >
            Mark All As Read
          </Button>
        </div>

        {/* Tabs */}
        <div className="border-b border-[#E2E7F0] mb-6">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium relative whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'text-[#001A5B] border-b-2 border-[#001A5B]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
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

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-lg border p-4 transition-all ${
                notification.isNew 
                  ? 'border-[#001A5B]/20 bg-[#001A5B]/5 shadow-sm hover:shadow-md hover:border-[#001A5B]/30' 
                  : 'border-[#E2E7F0] shadow-sm hover:shadow-md hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {notification.icon}
                  <div>
                    <h3 className="font-medium text-gray-900">{notification.title}</h3>
                    <p className="text-sm text-gray-500">{notification.message}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap ml-4">{notification.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 