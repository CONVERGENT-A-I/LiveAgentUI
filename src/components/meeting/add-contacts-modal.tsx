'use client'

import { useState } from 'react'
import { X, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import Image from 'next/image'

interface Contact {
  id: string
  name: string
  title?: string
  avatar?: string
  department?: string
  email?: string
  phone?: string
  type?: 'internal' | 'external'
}

interface AddContactsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddContacts: (contacts: Contact[]) => void
  existingInvitees: any[]
}

type ContactTab = 'All' | 'Favorites' | 'Departments' | 'External'

// Mock contacts data - in real app, this would come from API
const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Adam Loos',
    title: 'Title',
    department: 'Sales',
    avatar: 'https://i.pravatar.cc/150?img=11',
    email: 'adam.loos@company.com',
    type: 'internal'
  },
  {
    id: '2',
    name: 'Amy Thompson',
    title: 'Title',
    department: 'Sales',
    avatar: 'https://i.pravatar.cc/150?img=5',
    email: 'amy.thompson@company.com',
    type: 'internal'
  },
  {
    id: '3',
    name: 'Adam Jose',
    title: 'Title',
    department: 'Sales',
    avatar: 'https://i.pravatar.cc/150?img=12',
    email: 'adam.jose@company.com',
    type: 'internal'
  },
  {
    id: '4',
    name: 'Andrew Woods',
    title: 'Title',
    department: 'External',
    avatar: 'https://i.pravatar.cc/150?img=13',
    email: 'andrew.woods@external.com',
    type: 'external'
  },
  {
    id: '5',
    name: 'Bella Rogers',
    title: 'Title',
    department: 'Sales',
    avatar: 'https://i.pravatar.cc/150?img=9',
    email: 'bella.rogers@company.com',
    type: 'internal'
  },
  {
    id: '6',
    name: 'Barry Hallmark',
    title: 'Title',
    department: 'IT',
    avatar: 'https://i.pravatar.cc/150?img=14',
    email: 'barry.hallmark@company.com',
    type: 'internal'
  },
  {
    id: '7',
    name: 'Brain Johnson',
    title: 'Title',
    department: 'Finance',
    avatar: 'https://i.pravatar.cc/150?img=15',
    email: 'brain.johnson@company.com',
    type: 'internal'
  },
  {
    id: '8',
    name: 'Charlie Brown',
    title: 'Title',
    department: 'Finance',
    avatar: 'https://i.pravatar.cc/150?img=16',
    email: 'charlie.brown@company.com',
    type: 'internal'
  },
  {
    id: '9',
    name: 'Chaya Patrik',
    title: 'Title',
    department: 'Personal',
    avatar: 'https://i.pravatar.cc/150?img=10',
    email: 'chaya.patrik@company.com',
    type: 'internal'
  }
]

export function AddContactsModal({ 
  open, 
  onOpenChange, 
  onAddContacts,
  existingInvitees 
}: AddContactsModalProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<ContactTab>('All')
  const [selectedContacts, setSelectedContacts] = useState<Contact[]>([])

  const existingIds = existingInvitees.map(inv => inv.id)

  const filteredContacts = mockContacts.filter(contact => {
    // Filter by search
    const matchesSearch = !searchQuery || 
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.phone?.includes(searchQuery)

    // Filter by tab
    let matchesTab = true
    if (activeTab === 'External') {
      matchesTab = contact.type === 'external'
    } else if (activeTab === 'Departments') {
      matchesTab = contact.type === 'internal' && !!contact.department
    }
    // For 'All' and 'Favorites', show all contacts

    return matchesSearch && matchesTab
  })

  const toggleContact = (contact: Contact) => {
    if (selectedContacts.find(c => c.id === contact.id)) {
      setSelectedContacts(selectedContacts.filter(c => c.id !== contact.id))
    } else {
      setSelectedContacts([...selectedContacts, contact])
    }
  }

  const handleAdd = () => {
    onAddContacts(selectedContacts)
    setSelectedContacts([])
    setSearchQuery('')
    onOpenChange(false)
  }

  const handleCancel = () => {
    setSelectedContacts([])
    setSearchQuery('')
    onOpenChange(false)
  }

  // Group contacts by first letter
  const groupedContacts = filteredContacts.reduce((acc, contact) => {
    const firstLetter = contact.name[0].toUpperCase()
    if (!acc[firstLetter]) {
      acc[firstLetter] = []
    }
    acc[firstLetter].push(contact)
    return acc
  }, {} as Record<string, Contact[]>)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] bg-[#1a1f2e] border-gray-700">
        <DialogHeader className="border-b border-gray-700 pb-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-white">
              Add From Contacts
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCancel}
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, phone no."
              className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
            />
          </div>

          {/* Tabs */}
          <div className="flex gap-6 border-b border-gray-700">
            {(['All', 'Favorites', 'Departments', 'External'] as ContactTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'text-blue-500 border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Contact List */}
          <div className="max-h-[400px] overflow-y-auto">
            {Object.keys(groupedContacts).sort().map((letter) => (
              <div key={letter} className="mb-4">
                {/* Letter Header */}
                <div className="sticky top-0 bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-400 border-b border-gray-700">
                  {letter}
                </div>

                {/* Contacts */}
                <div className="space-y-1">
                  {groupedContacts[letter].map((contact) => {
                    const isSelected = selectedContacts.find(c => c.id === contact.id)
                    const isAlreadyInvited = existingIds.includes(contact.id)
                    
                    return (
                      <div
                        key={contact.id}
                        className={`flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 cursor-pointer ${
                          isAlreadyInvited ? 'opacity-50' : ''
                        }`}
                        onClick={() => !isAlreadyInvited && toggleContact(contact)}
                      >
                        <input
                          type="checkbox"
                          checked={!!isSelected}
                          disabled={isAlreadyInvited}
                          onChange={() => {}}
                          className="w-4 h-4 rounded border-gray-600 text-blue-600 bg-gray-700"
                        />
                        <Image
                          src={contact.avatar || 'https://i.pravatar.cc/150'}
                          alt={contact.name}
                          width={40}
                          height={40}
                          className="rounded-full"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-white">{contact.name}</div>
                          <div className="text-sm text-gray-400">{contact.title}</div>
                        </div>
                        {contact.department && (
                          <span className={`px-2 py-1 rounded text-xs ${
                            contact.type === 'external'
                              ? 'bg-orange-900/30 text-orange-400 border border-orange-800'
                              : contact.department === 'Sales'
                              ? 'bg-blue-900/30 text-blue-400 border border-blue-800'
                              : contact.department === 'IT'
                              ? 'bg-purple-900/30 text-purple-400 border border-purple-800'
                              : 'bg-green-900/30 text-green-400 border border-green-800'
                          }`}>
                            {contact.department}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}

            {filteredContacts.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                No contacts found
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-700">
            <span className={`text-sm ${selectedContacts.length > 0 ? 'text-red-500' : 'text-gray-500'}`}>
              {selectedContacts.length} Selected
            </span>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={handleCancel}
                className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleAdd}
                disabled={selectedContacts.length === 0}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Add
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
