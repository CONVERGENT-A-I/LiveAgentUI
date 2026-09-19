'use client'

import { useState } from 'react'
import { X, Search, Copy, Check, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Image from 'next/image'
import { AddContactsModal } from './add-contacts-modal'

interface InvitePanelProps {
  meetingLink: string
  onCopyLink: () => void
  linkCopied: boolean
  onClose: () => void
}

type InviteTab = 'Contacts' | 'Email' | 'Phone' | 'SMS'

interface Invitee {
  id: string
  name?: string
  email?: string
  phone?: string
  type: 'email' | 'phone' | 'contact'
  avatar?: string
}

export function InvitePanel({ meetingLink, onCopyLink, linkCopied, onClose }: InvitePanelProps) {
  const [activeTab, setActiveTab] = useState<InviteTab>('Contacts')
  const [searchQuery, setSearchQuery] = useState('')
  const [invitees, setInvitees] = useState<Invitee[]>([])
  const [showAddContacts, setShowAddContacts] = useState(false)

  const handleAddInvitee = () => {
    if (!searchQuery.trim()) return

    const newInvitee: Invitee = {
      id: Date.now().toString(),
      type: activeTab === 'Email' ? 'email' : 'phone',
      [activeTab === 'Email' ? 'email' : 'phone']: searchQuery
    }

    setInvitees([...invitees, newInvitee])
    setSearchQuery('')
  }

  const handleRemoveInvitee = (id: string) => {
    setInvitees(invitees.filter(inv => inv.id !== id))
  }

  const handleAddFromContacts = (contacts: any[]) => {
    const newInvitees = contacts.map(contact => ({
      id: contact.id,
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      type: 'contact' as const,
      avatar: contact.avatar
    }))
    setInvitees([...invitees, ...newInvitees])
  }

  const getPlaceholder = () => {
    switch (activeTab) {
      case 'Email':
        return 'e.g. name@company.com or name'
      case 'Phone':
        return 'e.g. +1 (555) 123-4567'
      case 'SMS':
        return 'e.g. +1 (555) 123-4567'
      default:
        return 'Search contacts by Name, email, phone'
    }
  }

  const getHelperText = () => {
    switch (activeTab) {
      case 'Contacts':
        return 'They will receive a notification and an email inviting them to the room'
      case 'Email':
        return 'They will receive an invitation link on this email'
      case 'Phone':
      case 'SMS':
        return 'They will receive an invitation link on this phone no.'
      default:
        return ''
    }
  }

  return (
    <>
      <div className="flex flex-col h-full bg-[#0F1419]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <h2 className="text-lg font-semibold">Invite others to the meeting</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-800">
          <div className="flex px-6">
            {(['Contacts', 'Email', 'Phone', 'SMS'] as InviteTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-500'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col p-6 overflow-hidden">
          {/* Helper Text */}
          <p className="text-sm text-gray-400 mb-4">{getHelperText()}</p>

          {/* Search/Input Area */}
          <div className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && activeTab !== 'Contacts') {
                    handleAddInvitee()
                  }
                }}
                placeholder={getPlaceholder()}
                className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500"
              />
            </div>
            {activeTab === 'Contacts' ? (
              <Button
                onClick={() => setShowAddContacts(true)}
                className="bg-blue-600 hover:bg-blue-700 px-6"
              >
                Add
              </Button>
            ) : (
              <Button
                onClick={handleAddInvitee}
                disabled={!searchQuery.trim()}
                className="bg-blue-600 hover:bg-blue-700 px-6"
              >
                Invite
              </Button>
            )}
          </div>

          {/* Invitees List */}
          <div className="flex-1 overflow-y-auto mb-4">
            {invitees.length > 0 ? (
              <div className="space-y-2">
                {invitees.map((invitee) => (
                  <div
                    key={invitee.id}
                    className="flex items-center gap-3 px-3 py-2 bg-gray-800/50 rounded-lg group"
                  >
                    {invitee.avatar ? (
                      <Image
                        src={invitee.avatar}
                        alt={invitee.name || ''}
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                        <span className="text-xs font-medium">
                          {invitee.name?.[0]?.toUpperCase() || 
                           invitee.email?.[0]?.toUpperCase() || 
                           '?'}
                        </span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      {invitee.name && (
                        <div className="font-medium truncate">{invitee.name}</div>
                      )}
                      <div className="text-sm text-gray-400 truncate">
                        {invitee.email || invitee.phone}
                      </div>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleRemoveInvitee(invitee.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-700"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-gray-600" />
                </div>
                <p className="text-gray-400 text-sm">
                  {activeTab === 'Contacts' 
                    ? 'No contacts added yet' 
                    : 'No invitations sent yet'}
                </p>
              </div>
            )}
          </div>

          {/* Meeting Link */}
          <div className="border-t border-gray-800 pt-4">
            <div className="flex items-center justify-between px-3 py-2 bg-gray-800/50 rounded-lg">
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-400 mb-1">Meeting Link:</div>
                <div className="text-sm font-mono truncate">{meetingLink}</div>
              </div>
              <Button
                size="sm"
                onClick={onCopyLink}
                className={`ml-3 ${
                  linkCopied 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {linkCopied ? (
                  <>
                    <Check className="w-4 h-4 mr-1" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" />
                    Copy Link
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Contacts Modal */}
      <AddContactsModal
        open={showAddContacts}
        onOpenChange={setShowAddContacts}
        onAddContacts={handleAddFromContacts}
        existingInvitees={invitees}
      />
    </>
  )
}
