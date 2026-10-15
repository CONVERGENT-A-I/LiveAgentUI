'use client'

import { useState, useEffect } from 'react'
import { X, Calendar as CalendarIcon, Clock, Search, ChevronLeft, Building2, MapPin, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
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
import { NMLSIdDisplay } from '@/components/contacts/NMLSIdDisplay'
import { CompanyTypeBadge } from '@/components/contacts/CompanyTypeBadge'
import { mockMLOs, mockCompanies, mockBranches, getMLODisplayName } from '@/data'
import type { CompanyType } from '@/types'

type EntityType = 'mlo' | 'company' | 'branch' | 'internal'

interface MeetingParticipant {
  id: string
  entityType: EntityType
  entityId: string
  name: string
  nmlsId?: string
  licenseStatus?: string
  companyName?: string
  companyType?: CompanyType
  avatar?: string
  role?: string
}

interface ScheduleMeetingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  preselectedContact?: MeetingParticipant
  onSchedule?: (meeting: {
    title: string
    date: Date
    startTime: string
    endTime: string
    participants: MeetingParticipant[]
  }) => void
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

// Helper to get entity details from NMLS data
const getEntityDetails = (entityType: EntityType, entityId: string): MeetingParticipant | null => {
  switch (entityType) {
    case 'mlo': {
      const mlo = mockMLOs.find(m => m.id === entityId)
      if (!mlo) return null
      const company = mlo.currentCompanyId ? mockCompanies.find(c => c.id === mlo.currentCompanyId) : null
      return {
        id: `mlo-${mlo.id}`,
        entityType: 'mlo',
        entityId: mlo.id,
        name: getMLODisplayName(mlo),
        nmlsId: mlo.nmlsId,
        licenseStatus: mlo.mloStatus,
        companyName: company?.legalName,
        avatar: mlo.avatarUrl
      }
    }
    case 'company': {
      const company = mockCompanies.find(c => c.id === entityId)
      if (!company) return null
      return {
        id: `company-${company.id}`,
        entityType: 'company',
        entityId: company.id,
        name: company.legalName,
        nmlsId: company.nmlsCompanyId,
        companyType: company.companyType,
        avatar: company.logoUrl
      }
    }
    case 'branch': {
      const branch = mockBranches.find(b => b.id === entityId)
      if (!branch) return null
      const company = mockCompanies.find(c => c.id === branch.companyId)
      return {
        id: `branch-${branch.id}`,
        entityType: 'branch',
        entityId: branch.id,
        name: branch.branchName,
        companyName: company?.legalName,
        companyType: company?.companyType
      }
    }
    default:
      return null
  }
}

export function ScheduleMeetingModal({ 
  open, 
  onOpenChange,
  preselectedContact,
  onSchedule
}: ScheduleMeetingModalProps) {
  const [meetingTitle, setMeetingTitle] = useState('ConvergentAI Meeting')
  const [meetingId, setMeetingId] = useState('') // Initialize empty to avoid hydration mismatch
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [startTime, setStartTime] = useState('11:00 AM')
  const [endTime, setEndTime] = useState('11:30 AM')
  const [allDay, setAllDay] = useState(false)
  const [repeatOption, setRepeatOption] = useState('does-not-repeat')
  const [meetingPurpose, setMeetingPurpose] = useState('')
  const [selectedParticipants, setSelectedParticipants] = useState<MeetingParticipant[]>(
    preselectedContact ? [preselectedContact] : []
  )
  const [sendNotification, setSendNotification] = useState(true)
  const [notificationTime, setNotificationTime] = useState('30')
  const [notificationUnit, setNotificationUnit] = useState('Minutes')
  const [showAddParticipants, setShowAddParticipants] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [participantSearch, setParticipantSearch] = useState('')
  const [addParticipantTab, setAddParticipantTab] = useState<EntityType>('mlo')
  const [filterActiveOnly, setFilterActiveOnly] = useState(true)

  // Generate meeting ID on client side only
  useEffect(() => {
    if (!meetingId) {
      setMeetingId(generateMeetingId())
    }
  }, [])

  // Filter MLOs
  const filteredMLOs = mockMLOs.filter(mlo => {
    if (filterActiveOnly && mlo.mloStatus !== 'active') return false
    if (!participantSearch) return true
    const query = participantSearch.toLowerCase()
    return (
      mlo.firstName.toLowerCase().includes(query) ||
      mlo.lastName.toLowerCase().includes(query) ||
      mlo.nmlsId.includes(query)
    )
  })

  // Filter Companies
  const filteredCompanies = mockCompanies.filter(company => {
    if (!participantSearch) return true
    const query = participantSearch.toLowerCase()
    return (
      company.legalName.toLowerCase().includes(query) ||
      company.dbaName?.toLowerCase().includes(query) ||
      company.nmlsCompanyId.includes(query)
    )
  })

  // Filter Branches
  const filteredBranches = mockBranches.filter(branch => {
    if (!participantSearch) return true
    const query = participantSearch.toLowerCase()
    return (
      branch.branchName.toLowerCase().includes(query) ||
      branch.address.city.toLowerCase().includes(query)
    )
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedDate) {
      alert('Please select a date for the meeting')
      return
    }

    // Parse the start time to create a proper date object
    const [time, period] = startTime.split(' ')
    const [hours, minutes] = time.split(':').map(Number)
    const adjustedHours = period === 'PM' && hours !== 12 ? hours + 12 : period === 'AM' && hours === 12 ? 0 : hours
    
    const meetingDateTime = new Date(selectedDate)
    meetingDateTime.setHours(adjustedHours, minutes, 0, 0)

    console.log('Meeting scheduled:', {
      title: meetingTitle,
      id: meetingId,
      date: meetingDateTime,
      startTime,
      endTime,
      allDay,
      repeat: repeatOption,
      purpose: meetingPurpose,
      participants: selectedParticipants,
      notification: sendNotification ? { time: notificationTime, unit: notificationUnit } : null
    })

    // Call the onSchedule callback if provided
    if (onSchedule) {
      onSchedule({
        title: meetingTitle,
        date: meetingDateTime,
        startTime,
        endTime,
        participants: selectedParticipants
      })
    }

    onOpenChange(false)
  }

  const removeParticipant = (participantId: string) => {
    setSelectedParticipants(prev => prev.filter(p => p.id !== participantId))
  }

  const addParticipant = (entityType: EntityType, entityId: string) => {
    const participant = getEntityDetails(entityType, entityId)
    if (!participant) return
    
    if (!selectedParticipants.find(p => p.id === participant.id)) {
      setSelectedParticipants(prev => [...prev, participant])
    }
  }

  const toggleParticipant = (entityType: EntityType, entityId: string) => {
    const participant = getEntityDetails(entityType, entityId)
    if (!participant) return

    if (selectedParticipants.find(p => p.id === participant.id)) {
      removeParticipant(participant.id)
    } else {
      addParticipant(entityType, entityId)
    }
  }

  const isSelected = (entityType: EntityType, entityId: string) => {
    const participant = getEntityDetails(entityType, entityId)
    return participant ? selectedParticipants.some(p => p.id === participant.id) : false
  }

  const filteredContacts = addParticipantTab === 'mlo' ? filteredMLOs :
                          addParticipantTab === 'company' ? filteredCompanies :
                          addParticipantTab === 'branch' ? filteredBranches : []

  if (showAddParticipants) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl max-h-[80vh] border border-[#E2E7F0] shadow-lg">
          <DialogHeader className="border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAddParticipants(false)}
                className="h-8 w-8 hover:bg-[#001A5B]/10"
              >
                <ChevronLeft className="h-5 w-5 text-[#001A5B]" />
              </Button>
              <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                Add Meeting Participants
              </DialogTitle>
            </div>
          </DialogHeader>

          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, NMLS ID..."
                value={participantSearch}
                onChange={(e) => setParticipantSearch(e.target.value)}
                className="pl-10 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
              />
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-gray-200">
              {[
                { type: 'mlo' as EntityType, label: 'MLOs', icon: User },
                { type: 'company' as EntityType, label: 'Companies', icon: Building2 },
                { type: 'branch' as EntityType, label: 'Branches', icon: MapPin }
              ].map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.type}
                    onClick={() => setAddParticipantTab(tab.type)}
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all ${
                      addParticipantTab === tab.type
                        ? 'text-[#001A5B] border-b-2 border-[#001A5B] bg-[#001A5B]/5'
                        : 'text-gray-500 hover:text-[#001A5B]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                    <Badge variant="secondary" className="ml-1">
                      {tab.type === 'mlo' ? filteredMLOs.length :
                       tab.type === 'company' ? filteredCompanies.length :
                       filteredBranches.length}
                    </Badge>
                  </button>
                )
              })}
            </div>

            {/* Filter for MLOs */}
            {addParticipantTab === 'mlo' && (
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="activeOnly"
                  checked={filterActiveOnly}
                  onChange={(e) => setFilterActiveOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-[#001A5B] focus:ring-[#001A5B]"
                />
                <label htmlFor="activeOnly" className="text-sm text-gray-600">
                  Active Licenses Only
                </label>
              </div>
            )}

            {/* Contact List */}
            <div className="max-h-[400px] overflow-y-auto space-y-2">
              {/* MLOs List */}
              {addParticipantTab === 'mlo' && filteredMLOs.map((mlo) => {
                const company = mlo.currentCompanyId ? mockCompanies.find(c => c.id === mlo.currentCompanyId) : null
                const selected = isSelected('mlo', mlo.id)
                return (
                  <div
                    key={mlo.id}
                    className="flex items-center gap-3 p-3 hover:bg-[#001A5B]/5 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-[#E2E7F0]"
                    onClick={() => toggleParticipant('mlo', mlo.id)}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-gray-300 text-[#001A5B] focus:ring-[#001A5B]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="font-medium text-[#001A5B]">{getMLODisplayName(mlo)}</div>
                        <NMLSIdDisplay nmlsId={mlo.nmlsId} />
                        <Badge variant={mlo.mloStatus === 'active' ? 'default' : 'secondary'} className="text-xs">
                          {mlo.mloStatus}
                        </Badge>
                      </div>
                      {company && (
                        <div className="text-sm text-gray-600 mt-1">{company.legalName}</div>
                      )}
                      {mlo.primaryState && (
                        <div className="text-xs text-gray-500 mt-1">{mlo.primaryState}</div>
                      )}
                    </div>
                  </div>
                )
              })}

              {/* Companies List */}
              {addParticipantTab === 'company' && filteredCompanies.map((company) => {
                const selected = isSelected('company', company.id)
                return (
                  <div
                    key={company.id}
                    className="flex items-center gap-3 p-3 hover:bg-[#001A5B]/5 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-[#E2E7F0]"
                    onClick={() => toggleParticipant('company', company.id)}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-gray-300 text-[#001A5B] focus:ring-[#001A5B]"
                    />
                    <Building2 className="h-10 w-10 text-[#001A5B]/70" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="font-medium text-[#001A5B]">{company.legalName}</div>
                        <CompanyTypeBadge type={company.companyType} />
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        HQ: {company.headquartersAddress.city}, {company.headquartersAddress.state}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">NMLS #{company.nmlsCompanyId}</div>
                    </div>
                  </div>
                )
              })}

              {/* Branches List */}
              {addParticipantTab === 'branch' && filteredBranches.map((branch) => {
                const company = mockCompanies.find(c => c.id === branch.companyId)
                const selected = isSelected('branch', branch.id)
                return (
                  <div
                    key={branch.id}
                    className="flex items-center gap-3 p-3 hover:bg-[#001A5B]/5 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-[#E2E7F0]"
                    onClick={() => toggleParticipant('branch', branch.id)}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-gray-300 text-[#001A5B] focus:ring-[#001A5B]"
                    />
                    <MapPin className="h-10 w-10 text-[#001A5B]/70" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="font-medium text-[#001A5B]">{branch.branchName}</div>
                        {company && <CompanyTypeBadge type={company.companyType} />}
                      </div>
                      {company && (
                        <div className="text-sm text-gray-600 mt-1">Parent: {company.legalName}</div>
                      )}
                      <div className="text-xs text-gray-500 mt-1">
                        {branch.address.city}, {branch.address.state}
                      </div>
                    </div>
                  </div>
                )
              })}

              {filteredContacts.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No {addParticipantTab === 'mlo' ? 'MLOs' : addParticipantTab === 'company' ? 'companies' : 'branches'} found
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <span className="text-sm text-[#001A5B] font-semibold">
                {selectedParticipants.length} Selected
              </span>
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowAddParticipants(false)}
                  className="border-[#E2E7F0] hover:border-gray-300"
                >
                  Go Back
                </Button>
                <Button 
                  onClick={() => setShowAddParticipants(false)}
                  className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Schedule A Meeting
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Meeting Title */}
          <div>
            <Label htmlFor="meetingTitle" className="text-sm font-medium text-gray-700">
              Meeting Title
            </Label>
            <Input
              id="meetingTitle"
              value={meetingTitle}
              onChange={(e) => setMeetingTitle(e.target.value)}
              className="mt-2 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
              required
            />
            <div className="text-xs text-[#001A5B] mt-1.5 text-right font-medium">
              ID: {meetingId || 'Generating...'}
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
                className="text-sm text-[#001A5B] hover:text-[#000d2e] font-semibold transition-colors"
              >
                + Add from contacts
              </button>
            </div>

            <div className="space-y-2">
              {selectedParticipants.map((participant) => (
                <div
                  key={participant.id}
                  className="flex items-center gap-2 px-3 py-2 bg-[#001A5B]/5 border border-[#E2E7F0] rounded-lg"
                >
                  {participant.entityType === 'mlo' && participant.avatar && (
                    <div className="w-6 h-6 rounded-full bg-[#001A5B] text-white flex items-center justify-center text-xs">
                      {participant.name.charAt(0)}
                    </div>
                  )}
                  {participant.entityType === 'company' && <Building2 className="h-5 w-5 text-[#001A5B]" />}
                  {participant.entityType === 'branch' && <MapPin className="h-5 w-5 text-[#001A5B]" />}
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{participant.name}</span>
                      {participant.nmlsId && <NMLSIdDisplay nmlsId={participant.nmlsId} />}
                      {participant.licenseStatus && (
                        <Badge variant={participant.licenseStatus === 'active' ? 'default' : 'secondary'} className="text-xs">
                          {participant.licenseStatus}
                        </Badge>
                      )}
                      {participant.companyType && <CompanyTypeBadge type={participant.companyType} />}
                    </div>
                    {participant.companyName && (
                      <div className="text-xs text-gray-500">{participant.companyName}</div>
                    )}
                  </div>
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
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <Label htmlFor="notification" className="text-sm font-medium text-gray-700">
                Send a Notification
              </Label>
              <Switch
                id="notification"
                checked={sendNotification}
                onCheckedChange={setSendNotification}
              />
            </div>

            {sendNotification && (
              <div className="space-y-3 pt-2">
                <div className="space-y-2">
                  <Label className="text-xs text-gray-600 font-medium">
                    Remind participants
                  </Label>
                  <div className="flex items-center gap-3">
                    <Input
                      type="number"
                      value={notificationTime}
                      onChange={(e) => setNotificationTime(e.target.value)}
                      className="w-24 text-center font-medium border-[#E2E7F0]"
                      min="1"
                    />
                    <Select value={notificationUnit} onValueChange={setNotificationUnit}>
                      <SelectTrigger className="w-[140px] border-[#E2E7F0]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Minutes">Minutes</SelectItem>
                        <SelectItem value="Hours">Hours</SelectItem>
                        <SelectItem value="Days">Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5">
                    before meeting starts
                  </p>
                </div>

                <div className="flex items-start gap-2 text-xs text-gray-500 bg-blue-50 border border-blue-100 rounded-md p-3">
                  <span className="text-blue-600 mt-0.5">ℹ️</span>
                  <p className="leading-relaxed">
                    Notifications will be sent via <span className="font-medium">SMS</span> to external participants with phone numbers and via <span className="font-medium">email</span> to internal contacts and external participants with email addresses.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              className="border-[#E2E7F0] hover:border-gray-300"
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
            >
              Schedule
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
