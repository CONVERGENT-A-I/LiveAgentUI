'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Phone,
  Mic,
  MicOff,
  Volume2,
  Settings,
  RotateCcw,
  Bell,
  BellOff,
  Pause,
  Play,
  Delete,
  Search,
  Check,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AudioSettingsPanel } from './audio-settings-panel'

const DIAL_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']

interface Contact {
  id: string
  name: string
  phone: string
  department: string
}

interface DialpadPanelProps {
  onDial?: (number: string) => void
  onRedial?: () => void
  lastDialedNumber?: string | null
  isCallActive?: boolean
  isMuted?: boolean
  isOnHold?: boolean
  onMuteToggle?: () => void
  onHoldToggle?: () => void
  muteRing?: boolean
  onMuteRingToggle?: () => void
  dndEnabled?: boolean
  onDndToggle?: (enabled: boolean) => void
  contacts: Contact[]
}

export function DialpadPanel({
  onDial,
  onRedial,
  lastDialedNumber = null,
  isCallActive = false,
  isMuted = false,
  isOnHold = false,
  onMuteToggle,
  onHoldToggle,
  muteRing = false,
  onMuteRingToggle,
  dndEnabled = false,
  onDndToggle,
  contacts,
}: DialpadPanelProps) {
  const [input, setInput] = useState('')
  const [audioSettingsOpen, setAudioSettingsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showContactDropdown, setShowContactDropdown] = useState(false)
  const [filteredContacts, setFilteredContacts] = useState(contacts)
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Filter contacts based on search
  useEffect(() => {
    const query = searchQuery.toLowerCase()
    if (query) {
      const filtered = contacts.filter(contact => 
        contact.name.toLowerCase().includes(query) || 
        contact.phone.includes(query)
      )
      setFilteredContacts(filtered)
    } else {
      setFilteredContacts(contacts)
    }
  }, [searchQuery, contacts])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowContactDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleContactSelect = (contact: Contact) => {
    setSelectedContact(contact)
    setSearchQuery(contact.name)
    setShowContactDropdown(false)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    if (!value) {
      setSelectedContact(null)
    }
  }

  const handleKeyPress = (key: string) => {
    setInput((prev) => prev + key)
  }

  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1))
  }

  const handleCall = () => {
    const numberToCall = selectedContact?.phone || input
    if (!numberToCall) return
    onDial?.(numberToCall)
    setInput('')
    setSearchQuery('')
    setSelectedContact(null)
  }

  const handleRedial = () => {
    if (!lastDialedNumber) return
    onRedial?.()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input) {
      handleCall()
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg rounded-xl bg-white border border-[#001A5B]/30 p-8 shadow-lg">
      {/* Top Controls Row */}
      <div className="mb-6 flex gap-2">
        {/* Contact Search */}
        <div className="flex-1 relative" ref={dropdownRef}>
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              onFocus={() => setShowContactDropdown(true)}
              className="pl-9 border-[#001A5B]/30 focus:border-[#001A5B]/50 focus:ring-[#001A5B]/50"
            />
          </div>
          
          {/* Contact Dropdown */}
          {showContactDropdown && filteredContacts.length > 0 && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-[#001A5B]/30 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {filteredContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="p-3 hover:bg-[#001A5B]/5 cursor-pointer border-b border-[#001A5B]/10 last:border-b-0 flex items-center justify-between transition-colors"
                  onClick={() => handleContactSelect(contact)}
                >
                  <div>
                    <div className="font-medium text-sm text-[#001A5B]">{contact.name}</div>
                    <div className="text-xs text-gray-500">{contact.phone}</div>
                    <div className="text-xs text-gray-400">{contact.department}</div>
                  </div>
                  {selectedContact?.id === contact.id && (
                    <Check className="h-4 w-4 text-[#001A5B]" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Redial */}
        <Button
          variant="outline"
          size="icon"
          onClick={handleRedial}
          disabled={!lastDialedNumber}
          title={lastDialedNumber ? `Redial ${lastDialedNumber}` : 'No previous call'}
          className="border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
        >
          <RotateCcw className="h-4 w-4 text-[#001A5B]" />
        </Button>

        {/* Mute Ring */}
        <Button
          variant={muteRing ? 'default' : 'outline'}
          size="icon"
          onClick={onMuteRingToggle}
          title="Mute ring"
          className={muteRing ? 'bg-gradient-to-br from-[#001A5B] to-[#000d2e]' : 'border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5'}
        >
          {muteRing ? <BellOff className="h-4 w-4" /> : <Bell className="h-4 w-4 text-[#001A5B]" />}
        </Button>

        {/* Audio Settings */}
        <Button
          variant="outline"
          size="icon"
          onClick={() => setAudioSettingsOpen(true)}
          title="Audio settings"
          className="border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
        >
          <Settings className="h-4 w-4 text-[#001A5B]" />
        </Button>
      </div>

      {/* Status Selector */}
      <div className="mb-6 flex items-center justify-between rounded-lg bg-gradient-to-br from-[#001A5B]/5 to-[#000d2e]/5 border border-[#001A5B]/20 px-3 py-2">
        <span className="text-sm text-[#001A5B] font-medium">Status</span>
        <Select
          value={dndEnabled ? 'dnd' : 'available'}
          onValueChange={(val) => onDndToggle?.(val === 'dnd')}
        >
          <SelectTrigger className="h-auto w-auto border-0 bg-transparent p-0 text-sm font-medium shadow-none text-[#001A5B]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="dnd">Do not disturb</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Number Display with Backspace */}
      <div className="mb-8 flex items-center justify-center gap-4">
        <p className="text-center text-3xl font-semibold text-[#001A5B] flex-1">
          {selectedContact?.phone || input || 'Enter number'}
        </p>
        {input && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBackspace}
            className="h-12 w-12 hover:bg-[#001A5B]/10 transition-colors"
            title="Delete"
          >
            <Delete className="h-5 w-5 text-[#001A5B]" />
          </Button>
        )}
      </div>

      {/* Dialpad Grid */}
      <div className="mb-8 grid grid-cols-3 justify-items-center gap-4">
        {DIAL_KEYS.map((key) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#001A5B]/10 to-[#000d2e]/10 text-2xl font-semibold text-[#001A5B] transition-all hover:from-[#001A5B]/20 hover:to-[#000d2e]/20 hover:shadow-md active:shadow-lg border border-[#001A5B]/20"
          >
            {key}
          </button>
        ))}
      </div>

      {/* Call Controls */}
      <div className="flex items-center justify-center gap-4">
        {/* Call/Hangup Button */}
        <Button
          size="lg"
          onClick={handleCall}
          disabled={!input && !selectedContact}
          className="h-16 w-16 rounded-full bg-green-500 hover:bg-green-600 hover:shadow-lg transition-all disabled:opacity-50"
        >
          <Phone className="h-6 w-6" />
        </Button>

        {/* Mute Button - Active during call */}
        <Button
          size="lg"
          variant={isMuted ? 'default' : 'outline'}
          onClick={onMuteToggle}
          disabled={!isCallActive}
          className={`h-14 w-14 rounded-full transition-all ${
            isMuted 
              ? 'bg-gradient-to-br from-[#001A5B] to-[#000d2e]' 
              : 'border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5'
          }`}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5 text-[#001A5B]" />}
        </Button>

        {/* Hold Button - Active during call */}
        <Button
          size="lg"
          variant={isOnHold ? 'default' : 'outline'}
          onClick={onHoldToggle}
          disabled={!isCallActive}
          className={`h-14 w-14 rounded-full transition-all ${
            isOnHold 
              ? 'bg-gradient-to-br from-[#001A5B] to-[#000d2e]' 
              : 'border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5'
          }`}
          title={isOnHold ? 'Resume' : 'Hold'}
        >
          {isOnHold ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5 text-[#001A5B]" />}
        </Button>

        {/* Speaker Settings */}
        <Button
          size="lg"
          variant="outline"
          onClick={() => setAudioSettingsOpen(true)}
          className="h-14 w-14 rounded-full border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
          title="Speaker settings"
        >
          <Volume2 className="h-5 w-5 text-[#001A5B]" />
        </Button>
      </div>

      {/* Audio Settings Dialog */}
      <AudioSettingsPanel
        open={audioSettingsOpen}
        onClose={() => setAudioSettingsOpen(false)}
      />
    </div>
  )
}
