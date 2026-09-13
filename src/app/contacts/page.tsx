'use client'
// Test comment for Vercel auto-deploy check - 2026-09-13

import { useState } from 'react'
import { Search, Video, ChevronDown, Phone, MessageSquare, Video as VideoIcon, MoreHorizontal, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useCallBanner } from '@/contexts/CallBannerContext'

interface Contact {
  name: string
  title: string
  avatar: string
  status?: 'online' | 'offline'
  phone?: string
  salesId?: string
  timeAgo?: string
}

interface Branch {
  title: string
  address: string
  members: number
  expanded?: boolean
  manager?: Contact
  contacts?: Contact[]
}

const branches: Branch[] = [
  {
    title: 'Branch Title A',
    address: '206 Saint Francis Rd, Eufaula, Alabama(AL), 36027',
    members: 132,
    manager: {
      name: 'Berry Halmark',
      title: 'Branch Manager',
      avatar: 'https://picsum.photos/id/1011/40/40',
      status: 'online'
    },
    contacts: [
      {
        name: 'Amy Thompson',
        title: 'Title',
        avatar: 'https://picsum.photos/id/1027/40/40',
        status: 'online',
        salesId: '14:23',
        phone: '+33 213 123 1231',
        timeAgo: '2m ago'
      },
      {
        name: 'Adam Loos',
        title: 'Title',
        avatar: 'https://picsum.photos/id/1012/40/40',
        status: 'offline',
        salesId: '14:23',
        phone: '+33 213 123 1231',
        timeAgo: '8m ago'
      }
    ]
  },
  {
    title: 'Branch Title B',
    address: '105, Pocola, Oklahoma(OK), 74902',
    members: 122,
    expanded: false
  }
]

const tabs = [
  { name: 'All', count: null },
  { name: 'Favorites', count: null },
  { name: 'Departments', count: null },
  { name: 'Branches', count: null },
  { name: 'External', count: null },
  { name: 'Notary', count: null },
]

const recentCalls: Contact[] = [
  {
    name: 'John Doe',
    title: 'VIA SALES HQ',
    avatar: 'https://picsum.photos/id/1015/40/40',
    phone: '+33 213 123 1231',
    timeAgo: '1m ago',
    salesId: '14:23'
  },
  {
    name: 'Sharon Williams',
    title: 'VIA SALES HQ',
    avatar: 'https://picsum.photos/id/1014/40/40',
    phone: '+33 213 123 1231',
    timeAgo: '2m ago',
    salesId: '14:23'
  }
]

export default function ContactsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const { setShowCallBanner, setPhoneNumber } = useCallBanner()

  const handleCallClick = (contact: Contact) => {
    setPhoneNumber(contact.phone || '')
    setShowCallBanner(true, {
      name: contact.name,
      phoneNumber: contact.phone || '',
      callType: 'Outgoing Voice Call',
      via: contact.title?.replace('VIA ', '') || 'SALES HQ'
    })
  }

  return (
    <div className="flex h-full">
      {/* Main Contact List */}
      <div className="flex-1 bg-white overflow-y-auto">
        <div className="border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">Contacts</h1>
                <p className="text-sm text-gray-500">136 contacts • Deploy Test</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Video className="h-4 w-4" />
                  <span>Invite to meeting</span>
                </Button>
                <Button variant="outline" className="px-2">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search name, phone no."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Tabs */}
            <div className="flex space-x-8 mt-6">
              {tabs.map((tab) => (
                <button
                  key={tab.name}
                  className={`pb-2 text-sm font-medium ${
                    tab.name === 'Departments'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.name}
                  {tab.count && <span className="ml-2 text-gray-400">({tab.count})</span>}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Contact List */}
        <div className="px-6 py-4">
          {branches.map((branch, index) => (
            <div key={index} className="mb-4 bg-gray-50 rounded-lg">
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">{branch.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      <span className="inline-block mr-1">📍</span>
                      {branch.address}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      <span className="inline-block mr-1">👥</span>
                      {branch.members} Members
                    </p>
                  </div>
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                </div>

                {branch.manager && (
                  <div className="mt-4">
                    <div className="text-sm text-gray-500 mb-2">Branch Manager</div>
                    <ContactRow contact={branch.manager} />
                  </div>
                )}

                {branch.contacts && (
                  <div className="mt-4">
                    <div className="text-sm text-gray-500 mb-2">Secondary Contact</div>
                    {branch.contacts.map((contact, contactIndex) => (
                      <ContactRow key={contactIndex} contact={contact} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 border-l border-gray-200 bg-white p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Recent Call Logs</h2>
          <Button variant="ghost" className="text-blue-600 text-sm">
            View All
          </Button>
        </div>

        <div className="space-y-4">
          {recentCalls.map((contact, index) => (
            <div 
              key={index} 
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
              onClick={() => handleCallClick(contact)}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <Phone className="h-5 w-5 text-gray-500" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">{contact.name}</div>
                  <div className="text-xs text-gray-500">
                    {contact.title}
                    {contact.salesId && (
                      <span className="ml-2 px-1.5 py-0.5 bg-gray-200 rounded text-gray-600">
                        {contact.salesId}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-sm text-gray-500">{contact.timeAgo}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ContactRow({ contact }: { contact: Contact }) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center space-x-3">
        <div className="relative">
          <Image
            src={contact.avatar}
            alt={contact.name}
            width={40}
            height={40}
            className="rounded-full"
          />
          {contact.status && (
            <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white
              ${contact.status === 'online' ? 'bg-green-500' : 'bg-gray-300'}`}
            />
          )}
        </div>
        <div>
          <div className="font-medium text-gray-900">{contact.name}</div>
          <div className="text-sm text-gray-500">
            {contact.title}
            {contact.salesId && (
              <span className="ml-2 px-1.5 py-0.5 bg-gray-200 rounded text-gray-600">
                {contact.salesId}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" className="rounded-full w-8 h-8 p-0">
          <Phone className="h-4 w-4 text-gray-500" />
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full w-8 h-8 p-0">
          <MessageSquare className="h-4 w-4 text-gray-500" />
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full w-8 h-8 p-0">
          <VideoIcon className="h-4 w-4 text-gray-500" />
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full w-8 h-8 p-0">
          <MoreHorizontal className="h-4 w-4 text-gray-500" />
        </Button>
      </div>
    </div>
  )
} 