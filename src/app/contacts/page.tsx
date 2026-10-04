'use client'
// Test comment for Vercel auto-deploy check - 2026-09-13

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Video, ChevronDown, Phone, MessageSquare, Video as VideoIcon, MoreHorizontal, Plus, Building2, User, Pencil, Trash2, Star, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useCallBanner } from '@/contexts/CallBannerContext'
import { useChat } from '@/contexts/ChatContext'
import { AddContactModal } from '@/components/add-contact-modal'
import { ScheduleMeetingModal } from '@/components/schedule-meeting-modal'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

type ContactType = 'All' | 'Favorites' | 'Departments' | 'Branches' | 'External' | 'Notary'

interface Contact {
  id: string
  name: string
  title: string
  avatar: string
  status?: 'online' | 'offline'
  phone?: string
  department?: string
  branch?: string
  type: 'internal' | 'external' | 'notary'
  isFavorite?: boolean
  notaryInfo?: {
    jurisdiction: string
    license: string
    expiryDate: string
    seal: string
  }
  company?: string
}

interface Branch {
  id: string
  title: string
  address: string
  members: number
  manager?: Contact
  contacts?: Contact[]
}

interface Department {
  id: string
  name: string
  contacts: Contact[]
}

interface NotaryContact {
  id: string
  name: string
  title: string
  avatar: string
  jurisdiction: string
  license: string
  expiryDate: string
  seal: string
  phone: string
}

// Sample data
const allContacts: Contact[] = [
  {
    id: '1',
    name: 'Adam Loos',
    title: 'Branch Manager',
    avatar: 'https://picsum.photos/id/1011/40/40',
    status: 'online',
    phone: '+33 213 123 1231',
    department: 'Sales',
    branch: 'Branch Title A',
    type: 'internal',
    isFavorite: false
  },
  {
    id: '2',
    name: 'Amy Thompson',
    title: 'Marketing Officer',
    avatar: 'https://picsum.photos/id/1027/40/40',
    status: 'online',
    phone: '+33 213 123 1231',
    department: 'Sales',
    branch: 'Branch Title A',
    type: 'internal',
    isFavorite: true
  },
  {
    id: '3',
    name: 'Aiden Meyers',
    title: 'Sales Manager',
    avatar: 'https://picsum.photos/id/1012/40/40',
    status: 'offline',
    phone: '+33 213 123 1231',
    department: 'Finance',
    branch: 'Branch Title A',
    type: 'internal',
    isFavorite: false
  },
  {
    id: '4',
    name: 'Andrew Woods',
    title: 'Operations Manager',
    avatar: 'https://picsum.photos/id/1013/40/40',
    status: 'online',
    phone: '+33 213 123 1231',
    department: 'Sales',
    branch: 'Branch Title B',
    type: 'external',
    company: 'ABC Company',
    isFavorite: false
  },
  {
    id: '5',
    name: 'Bella Rogers',
    title: 'Area Manager',
    avatar: 'https://picsum.photos/id/1025/40/40',
    status: 'online',
    phone: '+33 213 123 1231',
    department: 'Sales',
    branch: 'Branch Title B',
    type: 'internal',
    isFavorite: true
  },
  {
    id: '6',
    name: 'Berry Halmark',
    title: 'Field Officer',
    avatar: 'https://picsum.photos/id/1014/40/40',
    status: 'online',
    phone: '+33 213 123 1231',
    department: 'Sales',
    branch: 'Branch Title B',
    type: 'internal',
    isFavorite: true
  },
  {
    id: '7',
    name: 'Brain Johnson',
    title: 'Sales Representative',
    avatar: 'https://picsum.photos/id/1015/40/40',
    status: 'offline',
    phone: '+33 213 123 1231',
    department: 'Finance',
    branch: 'Branch Title A',
    type: 'internal',
    isFavorite: false
  }
]

const notaryContacts: NotaryContact[] = [
  {
    id: 'n1',
    name: 'Notary Title',
    title: 'Certified Notary',
    avatar: 'https://picsum.photos/id/1020/40/40',
    jurisdiction: 'New York',
    license: '8/27/81 • Expiring on: 3/12/2022',
    expiryDate: '3/12/2022',
    seal: 'Lorem ipsum',
    phone: '+33 213 123 1231'
  },
  {
    id: 'n2',
    name: 'Notary Title',
    title: 'Public Notary',
    avatar: 'https://picsum.photos/id/1021/40/40',
    jurisdiction: 'Florida',
    license: '8/27/81 • Expiring on: 3/12/2022',
    expiryDate: '3/12/2022',
    seal: 'Lorem ipsum',
    phone: '+33 213 123 1231'
  },
  {
    id: 'n3',
    name: 'Notary Title',
    title: 'Licensed Notary',
    avatar: 'https://picsum.photos/id/1022/40/40',
    jurisdiction: 'New York',
    license: '8/27/81 • Expiring on: 3/12/2022',
    expiryDate: '3/12/2022',
    seal: 'Lorem ipsum',
    phone: '+33 213 123 1231'
  }
]

const branches: Branch[] = [
  {
    id: 'b1',
    title: 'Branch Title A',
    address: '206 Saint Francis Rd, Eufaula, Alabama(AL), 36027',
    members: 132,
    manager: allContacts[0],
    contacts: [allContacts[1], allContacts[2]]
  },
  {
    id: 'b2',
    title: 'Branch Title B',
    address: '105, Pocola, Oklahoma(OK), 74902',
    members: 122,
    manager: allContacts[4],
    contacts: [allContacts[5], allContacts[6]]
  },
  {
    id: 'b3',
    title: 'Branch Title C',
    address: '7c E 5th Ave, Collegeville, Pennsylvania(PA), 19428',
    members: 162,
  },
  {
    id: 'b4',
    title: 'Branch Title D',
    address: '2920 Grand Haven Dr. Troy, Michigan(MI), 48083',
    members: 23,
  }
]

const departments: Department[] = [
  {
    id: 'd1',
    name: 'Sales',
    contacts: allContacts.filter(c => c.department === 'Sales')
  },
  {
    id: 'd2',
    name: 'Finance',
    contacts: allContacts.filter(c => c.department === 'Finance')
  }
]

const recentCalls: Contact[] = [
  {
    id: 'rc1',
    name: 'John Doe',
    title: 'SALES HQ',
    avatar: 'https://picsum.photos/id/1015/40/40',
    phone: '+33 213 123 1231',
    type: 'internal'
  },
  {
    id: 'rc2',
    name: 'Sharon Williams',
    title: 'SALES HQ',
    avatar: 'https://picsum.photos/id/1014/40/40',
    phone: '+33 213 123 1231',
    type: 'internal'
  }
]

export default function ContactsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddContactModal, setShowAddContactModal] = useState(false)
  const [activeTab, setActiveTab] = useState<ContactType>('All')
  const [contacts, setContacts] = useState<Contact[]>(allContacts)
  const [deleteContactId, setDeleteContactId] = useState<string | null>(null)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)
  const [expandedBranches, setExpandedBranches] = useState<Record<string, boolean>>({})
  const [showScheduleMeeting, setShowScheduleMeeting] = useState(false)
  const [meetingContact, setMeetingContact] = useState<Contact | null>(null)
  const router = useRouter()
  const { setShowCallBanner, setPhoneNumber } = useCallBanner()
  const { startNewChatWith } = useChat()

  const handleCallClick = (contact: Contact | NotaryContact) => {
    setPhoneNumber(contact.phone || '')
    setShowCallBanner(true, {
      name: contact.name,
      phoneNumber: contact.phone || '',
      callType: 'Outgoing Voice Call',
      via: 'title' in contact ? contact.title : 'SALES HQ'
    })
  }

  const handleVideoClick = () => {
    router.push('/meeting')
  }

  const handleChatClick = (contact: Contact | NotaryContact) => {
    startNewChatWith(contact.name)
  }

  const handleToggleFavorite = (contactId: string) => {
    setContacts(prevContacts =>
      prevContacts.map(contact =>
        contact.id === contactId
          ? { ...contact, isFavorite: !contact.isFavorite }
          : contact
      )
    )
  }

  const handleDeleteContact = (contactId: string) => {
    setContacts(prevContacts => prevContacts.filter(c => c.id !== contactId))
    setDeleteContactId(null)
  }

  const handleUpdateContact = (contact: Contact) => {
    setEditingContact(contact)
    setShowAddContactModal(true)
  }

  const handleScheduleMeeting = (contact: Contact) => {
    setMeetingContact(contact)
    setShowScheduleMeeting(true)
  }

  const toggleBranch = (branchId: string) => {
    setExpandedBranches(prev => ({
      ...prev,
      [branchId]: !prev[branchId]
    }))
  }

  const getFilteredContent = () => {
    let contactsList: Contact[] = []
    
    switch (activeTab) {
      case 'All':
        contactsList = contacts
        break
      case 'Favorites':
        contactsList = contacts.filter(c => c.isFavorite)
        break
      case 'External':
        contactsList = contacts.filter(c => c.type === 'external')
        break
      case 'Departments':
      case 'Branches':
      case 'Notary':
        return null // Will handle separately
      default:
        contactsList = contacts
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      contactsList = contactsList.filter(contact => 
        contact.name.toLowerCase().includes(query) ||
        contact.title.toLowerCase().includes(query) ||
        contact.phone?.includes(query) ||
        contact.department?.toLowerCase().includes(query) ||
        contact.branch?.toLowerCase().includes(query)
      )
    }

    return contactsList
  }

  const filteredContacts = getFilteredContent()

  const getFilteredDepartments = () => {
    if (!searchQuery.trim()) return departments
    
    const query = searchQuery.toLowerCase()
    return departments.map(dept => ({
      ...dept,
      contacts: dept.contacts.filter(contact =>
        contact.name.toLowerCase().includes(query) ||
        contact.title.toLowerCase().includes(query) ||
        contact.phone?.includes(query)
      )
    })).filter(dept => dept.contacts.length > 0)
  }

  const getFilteredBranches = () => {
    if (!searchQuery.trim()) return branches
    
    const query = searchQuery.toLowerCase()
    return branches.filter(branch => {
      // Check branch name and address
      if (branch.title.toLowerCase().includes(query) || 
          branch.address.toLowerCase().includes(query)) {
        return true
      }
      
      // Check if manager matches
      if (branch.manager && (
        branch.manager.name.toLowerCase().includes(query) ||
        branch.manager.title.toLowerCase().includes(query)
      )) {
        return true
      }
      
      // Check if any contact matches
      if (branch.contacts && branch.contacts.some(contact =>
        contact.name.toLowerCase().includes(query) ||
        contact.title.toLowerCase().includes(query)
      )) {
        return true
      }
      
      return false
    })
  }

  const getFilteredNotaries = () => {
    if (!searchQuery.trim()) return notaryContacts
    
    const query = searchQuery.toLowerCase()
    return notaryContacts.filter(notary =>
      notary.name.toLowerCase().includes(query) ||
      notary.jurisdiction.toLowerCase().includes(query) ||
      notary.phone?.includes(query)
    )
  }

  const renderContent = () => {
    if (activeTab === 'Departments') {
      const filteredDepartments = getFilteredDepartments()
      
      if (filteredDepartments.length === 0) {
        return (
          <div className="px-6 py-8 text-center text-gray-500">
            No contacts found matching "{searchQuery}"
          </div>
        )
      }
      
      return (
        <div className="px-6 py-4">
          {filteredDepartments.map((dept) => (
            <div key={dept.id} className="mb-6">
              <h3 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                {dept.name}
              </h3>
              <div className="space-y-2">
                {dept.contacts.map((contact) => (
                  <ContactListItem 
                    key={contact.id} 
                    contact={contact} 
                    onCallClick={handleCallClick}
                    onVideoClick={handleVideoClick}
                    onChatClick={handleChatClick}
                    onToggleFavorite={handleToggleFavorite}
                    onDelete={setDeleteContactId}
                    onUpdate={handleUpdateContact}
                    onScheduleMeeting={handleScheduleMeeting}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )
    }

    if (activeTab === 'Branches') {
      const filteredBranches = getFilteredBranches()
      
      if (filteredBranches.length === 0) {
        return (
          <div className="px-6 py-8 text-center text-gray-500">
            No branches found matching "{searchQuery}"
          </div>
        )
      }
      
      return (
        <div className="px-6 py-4">
          {filteredBranches.map((branch) => {
            const isExpanded = expandedBranches[branch.id] ?? true // Default to expanded
            
            return (
              <div key={branch.id} className="mb-4 bg-white rounded-xl overflow-hidden border border-[#E2E7F0] shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200">
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#001A5B]/10 to-[#000d2e]/10 rounded flex items-center justify-center flex-shrink-0">
                        <Building2 className="h-5 w-5 text-[#001A5B]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#001A5B]">{branch.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">
                          📍 {branch.address}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          👥 {branch.members} Members
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleBranch(branch.id)}
                      className="p-1 hover:bg-[#001A5B]/10 rounded transition-colors"
                    >
                      <ChevronDown 
                        className={`h-5 w-5 text-[#001A5B] transition-transform duration-200 ${
                          isExpanded ? '' : '-rotate-90'
                        }`} 
                      />
                    </button>
                  </div>

                  {isExpanded && (
                    <>
                      {branch.manager && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="text-xs text-gray-500 mb-2">Branch Manager</div>
                          <ContactListItem 
                            contact={branch.manager} 
                            onCallClick={handleCallClick}
                            onVideoClick={handleVideoClick}
                            onChatClick={handleChatClick}
                            onToggleFavorite={handleToggleFavorite}
                            onDelete={setDeleteContactId}
                            onUpdate={handleUpdateContact}
                            onScheduleMeeting={handleScheduleMeeting}
                          />
                        </div>
                      )}

                      {branch.contacts && branch.contacts.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="text-xs text-gray-500 mb-2">Team Members</div>
                          <div className="space-y-2">
                            {branch.contacts.map((contact) => (
                              <ContactListItem 
                                key={contact.id} 
                                contact={contact} 
                                onCallClick={handleCallClick}
                                onVideoClick={handleVideoClick}
                                onChatClick={handleChatClick}
                                onToggleFavorite={handleToggleFavorite}
                                onDelete={setDeleteContactId}
                                onUpdate={handleUpdateContact}
                                onScheduleMeeting={handleScheduleMeeting}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )
    }

    if (activeTab === 'Notary') {
      const filteredNotaries = getFilteredNotaries()
      
      if (filteredNotaries.length === 0) {
        return (
          <div className="px-6 py-8 text-center text-gray-500">
            No notaries found matching "{searchQuery}"
          </div>
        )
      }
      
      return (
        <div className="px-6 py-4">
          {filteredNotaries.map((notary) => (
            <div key={notary.id} className="mb-4 bg-white border border-[#E2E7F0] rounded-xl p-5 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#001A5B]/10 to-[#000d2e]/10 rounded flex items-center justify-center flex-shrink-0">
                  <User className="h-5 w-5 text-[#001A5B]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#001A5B]">{notary.name}</h3>
                  <p className="text-sm text-gray-600">📍 {notary.jurisdiction}</p>
                  <p className="text-sm text-gray-500 mt-1">License: {notary.license} • Seal: {notary.seal}</p>
                  
                  <div className="flex items-center gap-1 mt-3">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="rounded-full h-8 w-8 p-0 hover:bg-[#001A5B]/10 transition-colors"
                      onClick={() => handleCallClick(notary)}
                    >
                      <Phone className="h-4 w-4 text-[#001A5B]" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="rounded-full h-8 w-8 p-0 hover:bg-[#001A5B]/10 transition-colors"
                      onClick={() => handleChatClick(notary)}
                    >
                      <MessageSquare className="h-4 w-4 text-[#001A5B]" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="rounded-full h-8 w-8 p-0 hover:bg-[#001A5B]/10 transition-colors"
                      onClick={handleVideoClick}
                    >
                      <VideoIcon className="h-4 w-4 text-[#001A5B]" />
                    </Button>
                    <Button variant="ghost" size="sm" className="rounded-full h-8 w-8 p-0 hover:bg-[#001A5B]/10 transition-colors">
                      <MoreHorizontal className="h-4 w-4 text-[#001A5B]" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )
    }

    // All, Favorites, External - render contact list
    if (filteredContacts) {
      if (filteredContacts.length === 0) {
        return (
          <div className="px-6 py-8 text-center text-gray-500">
            No contacts found matching "{searchQuery}"
          </div>
        )
      }
      
      // Group by first letter
      const groupedContacts = filteredContacts.reduce((acc, contact) => {
        const firstLetter = contact.name[0].toUpperCase()
        if (!acc[firstLetter]) {
          acc[firstLetter] = []
        }
        acc[firstLetter].push(contact)
        return acc
      }, {} as Record<string, Contact[]>)

      return (
        <div className="px-6 py-4">
          {Object.keys(groupedContacts).sort().map((letter) => (
            <div key={letter} className="mb-6">
              <h3 className="text-sm font-semibold text-[#001A5B]/60 mb-3">{letter}</h3>
              <div className="space-y-2">
                {groupedContacts[letter].map((contact) => (
                  <ContactListItem 
                    key={contact.id} 
                    contact={contact} 
                    onCallClick={handleCallClick}
                    onVideoClick={handleVideoClick}
                    onChatClick={handleChatClick}
                    onToggleFavorite={handleToggleFavorite}
                    onDelete={setDeleteContactId}
                    onUpdate={handleUpdateContact}
                    onScheduleMeeting={handleScheduleMeeting}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )
    }

    return null
  }

  return (
    <div className="flex h-full">
      {/* Add Contact Modal */}
      <AddContactModal 
        open={showAddContactModal} 
        onOpenChange={setShowAddContactModal}
      />

      {/* Schedule Meeting Modal */}
      <ScheduleMeetingModal
        open={showScheduleMeeting}
        onOpenChange={setShowScheduleMeeting}
        preselectedContact={meetingContact || undefined}
        allContacts={contacts}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteContactId !== null} onOpenChange={() => setDeleteContactId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{' '}
              <strong>{contacts.find(c => c.id === deleteContactId)?.name}</strong> from contacts?
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => deleteContactId && handleDeleteContact(deleteContactId)}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Main Contact List */}
      <div className="flex-1 bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50 overflow-y-auto">
        <div className="border-b border-gray-200 bg-white shadow-sm">
          <div className="px-6 py-4">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h1 className="text-2xl font-semibold text-[#001A5B] flex items-center">
                  <span className="w-1 h-8 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                  Contacts
                </h1>
                <p className="text-sm text-gray-500 ml-4">{contacts.length} contacts</p>
              </div>
              <div className="flex space-x-2">
                <Button 
                  className="px-3 border-2 border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
                  variant="outline"
                  onClick={() => setShowAddContactModal(true)}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  <span>Add Contact</span>
                </Button>
              </div>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search name, phone no."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-[#001A5B]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001A5B]/50 focus:border-transparent transition-all"
              />
            </div>

            {/* Tabs */}
            <div className="flex space-x-8 mt-6 overflow-x-auto">
              {(['All', 'Favorites', 'Departments', 'Branches', 'External', 'Notary'] as ContactType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-sm font-medium whitespace-nowrap transition-all ${
                    activeTab === tab
                      ? 'text-[#001A5B] border-b-2 border-[#001A5B]'
                      : 'text-gray-500 hover:text-[#001A5B]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Contact List Content */}
        {renderContent()}
      </div>

      {/* Right Sidebar */}
      <div className="w-80 border-l border-gray-200 bg-white p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Recent Call Logs
          </h2>
          <Button 
            variant="ghost" 
            className="text-[#001A5B] hover:bg-[#001A5B]/10 text-sm"
            onClick={() => router.push('/deskphone')}
          >
            View All
          </Button>
        </div>

        <div className="space-y-3">
          {recentCalls.map((contact) => (
            <div 
              key={contact.id} 
              className="flex items-center justify-between p-4 bg-white rounded-xl border border-[#E2E7F0] shadow-sm hover:shadow-md hover:border-gray-300 cursor-pointer transition-all duration-200 group"
              onClick={() => handleCallClick(contact)}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#001A5B]/10 to-[#000d2e]/10 rounded-full flex items-center justify-center group-hover:from-[#001A5B]/20 group-hover:to-[#000d2e]/20 transition-all">
                  <Phone className="h-5 w-5 text-[#001A5B]" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">{contact.name}</div>
                  <div className="text-xs text-gray-500">
                    VIA {contact.title}
                  </div>
                </div>
              </div>
              <div className="text-sm text-gray-500">1m ago</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ContactListItem({ 
  contact, 
  onCallClick,
  onVideoClick,
  onChatClick,
  onToggleFavorite,
  onDelete,
  onUpdate,
  onScheduleMeeting
}: { 
  contact: Contact
  onCallClick: (contact: Contact) => void
  onVideoClick: () => void
  onChatClick: (contact: Contact) => void
  onToggleFavorite: (contactId: string) => void
  onDelete: (contactId: string) => void
  onUpdate: (contact: Contact) => void
  onScheduleMeeting: (contact: Contact) => void
}) {
  return (
    <div className="flex items-center justify-between py-3 px-4 bg-white rounded-xl border border-[#E2E7F0] shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200">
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
          <div className="font-medium text-[#001A5B] flex items-center gap-2">
            {contact.name}
            {contact.isFavorite && (
              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            )}
          </div>
          <div className="text-sm text-gray-500">
            {contact.title}
            {contact.type === 'external' && contact.company && (
              <span className="ml-2 px-2 py-0.5 bg-[#001A5B]/10 text-[#001A5B] rounded text-xs font-medium">
                External
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-1">
        <Button 
          variant="ghost" 
          size="sm" 
          className="rounded-full w-8 h-8 p-0 hover:bg-[#001A5B]/10 transition-colors"
          onClick={(e) => {
            e.stopPropagation()
            onCallClick(contact)
          }}
        >
          <Phone className="h-4 w-4 text-[#001A5B]" />
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="rounded-full w-8 h-8 p-0 hover:bg-[#001A5B]/10 transition-colors"
          onClick={(e) => {
            e.stopPropagation()
            onChatClick(contact)
          }}
        >
          <MessageSquare className="h-4 w-4 text-[#001A5B]" />
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="rounded-full w-8 h-8 p-0 hover:bg-[#001A5B]/10 transition-colors"
          onClick={(e) => {
            e.stopPropagation()
            onVideoClick()
          }}
        >
          <VideoIcon className="h-4 w-4 text-[#001A5B]" />
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="sm" 
              className="rounded-full w-8 h-8 p-0 hover:bg-[#001A5B]/10 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="h-4 w-4 text-[#001A5B]" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem 
              onClick={(e) => {
                e.stopPropagation()
                onScheduleMeeting(contact)
              }}
            >
              <Calendar className="mr-2 h-4 w-4" />
              Schedule a meeting
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={(e) => {
                e.stopPropagation()
                onToggleFavorite(contact.id)
              }}
            >
              <Star className={`mr-2 h-4 w-4 ${contact.isFavorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
              {contact.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={(e) => {
                e.stopPropagation()
                onUpdate(contact)
              }}
            >
              <Pencil className="mr-2 h-4 w-4" />
              Update
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={(e) => {
                e.stopPropagation()
                onDelete(contact.id)
              }}
              className="text-red-600 focus:text-red-600"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}