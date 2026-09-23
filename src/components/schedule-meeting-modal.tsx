'use client'

import { useState } from 'react'
import { X, Calendar as CalendarIcon, Clock, Search, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { format } from 'date-fns'
import Image from 'next/image'

interface Contact {
  id: string
  name: string
  title?: string
  avatar?: string
  department?: string
  phone?: string
  email?: string
  branch?: string
  status?: 'online' | 'offline'
  type?: 'internal' | 'external' | 'notary' | 'contact' | 'phone' | 'email'
  isFavorite?: boolean
  notaryInfo?: {
    jurisdiction: string
    license: string
    expiryDate: string
    seal: string
  }
  company?: string
}

interface ScheduleMeetingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  preselectedContact?: Contact
  allContacts?: Contact[]
}

const generateMeetingId = () => {
  return `CAI-${Math.floor(Math.random() * 900000) + 100000}-HB`
}

const timeSlots = Array.from({ length: 48 }, (_, i) => {
  const hour = Math.floor(i / 2)
  const minute = i % 2 === 0 ? '00' : '30'
  const period = hour < 12 ? 'AM' : 'PM'
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
  return `${displayHour.toString().padStart(2, '0')}:${minute} ${period}`
})

export function ScheduleMeetingModal({ 
  open, 
  onOpenChange,
  preselectedContact,
  allContacts = []
}: ScheduleMeetingModalProps) {
  const [meetingTitle, setMeetingTitle] = useState('ConvergentAI Meeting')
  const [meetingId] = useState(generateMeetingId())
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [startTime, setStartTime] = useState('11:00 AM')
  const [endTime, setEndTime] = useState('11:30 AM')
  const [allDay, setAllDay] = useState(false)
  const [repeatOption, setRepeatOption] = useState('does-not-repeat')
  const [meetingPurpose, setMeetingPurpose] = useState('')
  const [selectedParticipants, setSelectedParticipants] = useState<Contact[]>(
    preselectedContact ? [preselectedContact] : []
  )
  const [sendNotification, setSendNotification] = useState(true)
  const [notificationTime, setNotificationTime] = useState('30')
  const [notificationUnit, setNotificationUnit] = useState('Minutes')
  const [showAddParticipants, setShowAddParticipants] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [participantSearch, setParticipantSearch] = useState('')
  const [addParticipantTab, setAddParticipantTab] = useState<'All' | 'Favorites' | 'Departments' | 'Branches' | 'External'>('All')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Meeting scheduled:', {
      title: meetingTitle,
      id: meetingId,
      date: selectedDate,
      startTime,
      endTime,
      allDay,
      repeat: repeatOption,
      purpose: meetingPurpose,
      participants: selectedParticipants,
      notification: sendNotification ? { time: notificationTime, unit: notificationUnit } : null
    })
    onOpenChange(false)
  }

  const removeParticipant = (participantId: string) => {
    setSelectedParticipants(prev => prev.filter(p => p.id !== participantId))
  }

  const addParticipant = (contact: Contact) => {
    if (!selectedParticipants.find(p => p.id === contact.id)) {
      setSelectedParticipants(prev => [...prev, contact])
    }
  }

  const toggleParticipant = (contact: Contact) => {
    if (selectedParticipants.find(p => p.id === contact.id)) {
      removeParticipant(contact.id)
    } else {
      addParticipant(contact)
    }
  }

  const filteredContacts = allContacts.filter(contact =>
    contact.name.toLowerCase().includes(participantSearch.toLowerCase()) ||
    contact.email?.toLowerCase().includes(participantSearch.toLowerCase()) ||
    contact.phone?.includes(participantSearch)
  )

  if (showAddParticipants) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAddParticipants(false)}
                className="h-8 w-8"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <DialogTitle>Add From Contacts</DialogTitle>
            </div>
          </DialogHeader>

          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search name, phone no."
                value={participantSearch}
                onChange={(e) => setParticipantSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Tabs */}
            <div className="flex gap-6 border-b">
              {(['All', 'Favorites', 'Departments', 'Branches', 'External'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setAddParticipantTab(tab)}
                  className={`pb-2 text-sm font-medium ${
                    addParticipantTab === tab
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Contact List */}
            <div className="max-h-[400px] overflow-y-auto space-y-2">
              {filteredContacts.map((contact) => {
                const isSelected = selectedParticipants.find(p => p.id === contact.id)
                return (
                  <div
                    key={contact.id}
                    className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                    onClick={() => toggleParticipant(contact)}
                  >
                    <input
                      type="checkbox"
                      checked={!!isSelected}
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    <Image
                      src={contact.avatar || 'https://picsum.photos/id/1011/40/40'}
                      alt={contact.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{contact.name}</div>
                      <div className="text-sm text-gray-500">{contact.title}</div>
                    </div>
                    {contact.department && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                        {contact.department}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t">
              <span className="text-sm text-red-600">
                {selectedParticipants.length} Selected
              </span>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowAddParticipants(false)}>
                  Go Back
                </Button>
                <Button onClick={() => setShowAddParticipants(false)}>
                  Add
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Schedule A Meeting</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Meeting Title */}
          <div>
            <Label htmlFor="meetingTitle" className="text-sm text-gray-600">
              Meeting Title
            </Label>
            <Input
              id="meetingTitle"
              value={meetingTitle}
              onChange={(e) => setMeetingTitle(e.target.value)}
              className="mt-1"
              required
            />
            <div className="text-xs text-gray-500 mt-1 text-right">
              ID: {meetingId}
            </div>
          </div>

          {/* When & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-gray-600">When *</Label>
              <Popover open={showDatePicker} onOpenChange={setShowDatePicker}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal mt-1"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, 'PPP') : 'Choose date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => {
                      setSelectedDate(date)
                      setShowDatePicker(false)
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <Label className="text-sm text-gray-600">Time *</Label>
              <div className="flex gap-2 mt-1">
                <Select value={startTime} onValueChange={setStartTime} disabled={allDay}>
                  <SelectTrigger className="flex-1">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <SelectValue placeholder="From" />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="max-h-[200px]">
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={endTime} onValueChange={setEndTime} disabled={allDay}>
                  <SelectTrigger className="flex-1">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <SelectValue placeholder="To" />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="max-h-[200px]">
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* All Day & Repeat */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="allDay"
                checked={allDay}
                onChange={(e) => setAllDay(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="allDay" className="text-sm cursor-pointer">
                All Day
              </Label>
            </div>

            <Select value={repeatOption} onValueChange={setRepeatOption}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="does-not-repeat">Does not repeat</SelectItem>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly-monday">Weekly on Monday</SelectItem>
                <SelectItem value="weekly-friday">Weekly on Friday</SelectItem>
                <SelectItem value="monthly-first-monday">Monthly on First Monday</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Meeting Purpose */}
          <div>
            <Label htmlFor="purpose" className="text-sm text-gray-600">
              Meeting Purpose (Optional)
            </Label>
            <Textarea
              id="purpose"
              placeholder="e.g. quick catch up on new lead status"
              value={meetingPurpose}
              onChange={(e) => setMeetingPurpose(e.target.value)}
              className="mt-1 min-h-[60px]"
            />
          </div>

          {/* Add Participants */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm text-gray-600">Add Participants</Label>
              <button
                type="button"
                onClick={() => setShowAddParticipants(true)}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                + Add from contacts
              </button>
            </div>

            <div className="space-y-2">
              {selectedParticipants.map((participant) => (
                <div
                  key={participant.id}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg"
                >
                  {participant.avatar && (
                    <Image
                      src={participant.avatar}
                      alt={participant.name}
                      width={24}
                      height={24}
                      className="rounded-full"
                    />
                  )}
                  <span className="text-sm flex-1">{participant.name}</span>
                  <button
                    type="button"
                    onClick={() => removeParticipant(participant.id)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}

              {selectedParticipants.length === 0 && (
                <div className="text-sm text-gray-400 text-center py-4 border-2 border-dashed rounded-lg">
                  No participants added yet
                </div>
              )}
            </div>
          </div>

          {/* Send Notification */}
          <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between">
              <Label htmlFor="notification" className="text-sm font-medium">
                Send a Notification
              </Label>
              <Switch
                id="notification"
                checked={sendNotification}
                onCheckedChange={setSendNotification}
              />
            </div>

            {sendNotification && (
              <>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={notificationTime}
                    onChange={(e) => setNotificationTime(e.target.value)}
                    className="w-20"
                    min="1"
                  />
                  <Select value={notificationUnit} onValueChange={setNotificationUnit}>
                    <SelectTrigger className="w-[120px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Minutes">Minutes</SelectItem>
                      <SelectItem value="Hours">Hours</SelectItem>
                      <SelectItem value="Days">Days</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-gray-600">before meeting starts</span>
                </div>

                <div className="flex items-start gap-2 text-xs text-gray-500">
                  <span className="mt-0.5">ℹ️</span>
                  <p>
                    A notification will be sent via SMS to external participants with phone no. and via email to internal contacts
                    and external participant with email.
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Schedule
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
