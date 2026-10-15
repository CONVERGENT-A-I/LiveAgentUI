'use client'

import { useState } from 'react'
import { Phone, Search, Building2, User, MapPin, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DialpadPanel } from '@/components/deskphone/dialpad-panel'
import { IncomingCallBanner } from '@/components/deskphone/incoming-call-banner'
import { EnhancedCallerID } from '@/components/deskphone/enhanced-caller-id'
import { useCallBanner } from '@/contexts/CallBannerContext'
import { mockMLOs } from '@/data/mockMLOs'
import { mockCompanies } from '@/data/mockCompanies'
import { mockBranches } from '@/data/mockBranches'
import { lookupPhoneNumber, PhoneLookupResult, formatPhoneNumber } from '@/utils/phoneNumberLookup'

type CallType = 'all' | 'outgoing' | 'incoming' | 'missed'

interface Call {
  id: string
  name: string
  number: string
  time: string
  type: 'outgoing' | 'incoming' | 'missed'
  via: string
  timestamp: number // For filtering by date
  // NMLS enrichment
  entityType?: 'mlo' | 'company' | 'branch'
  nmlsId?: string
  companyName?: string
  licenseStatus?: string
}

// Sample contacts list (same as in chat-drawer)
const contacts = [
  { id: '1', name: 'Amy Thompson', phone: '+1234567890', department: 'IT' },
  { id: '2', name: 'John Doe', phone: '+1234567891', department: 'Sales' },
  { id: '3', name: 'Sarah Wilson', phone: '+1234567892', department: 'External' },
  { id: '4', name: 'Mike Johnson', phone: '+1234567893', department: 'HR' },
  { id: '5', name: 'Emily Davis', phone: '+1234567894', department: 'Marketing' },
  { id: '6', name: 'David Brown', phone: '+1234567895', department: 'IT' },
  { id: '7', name: 'Lisa Anderson', phone: '+1234567896', department: 'Sales' },
  { id: '8', name: 'Tom Martinez', phone: '+1234567897', department: 'Support' },
]

// Create enriched initial calls with NMLS data
function createInitialCalls(): Call[] {
  // Use actual phone numbers from mock data
  const adamLoos = mockMLOs.find(m => m.nmlsId === '1234567')
  const firstNational = mockCompanies.find(c => c.nmlsCompanyId === '123456')
  const charlotteBranch = mockBranches.find(b => b.nmlsBranchId === '123456-1')
  
  const calls: Call[] = []
  
  if (adamLoos) {
    calls.push({
      id: '1',
      name: `${adamLoos.firstName} ${adamLoos.lastName}`,
      number: adamLoos.businessPhone,
      time: '1h ago',
      type: 'outgoing',
      via: 'SALES HQ',
      timestamp: Date.now() - 3600000,
      entityType: 'mlo',
      nmlsId: adamLoos.nmlsId,
      companyName: firstNational?.legalName,
      licenseStatus: adamLoos.mloStatus
    })
  }
  
  if (firstNational) {
    calls.push({
      id: '2',
      name: firstNational.legalName,
      number: firstNational.mainPhone,
      time: '8m ago',
      type: 'incoming',
      via: 'SALES HQ',
      timestamp: Date.now() - 480000,
      entityType: 'company',
      nmlsId: firstNational.nmlsCompanyId,
      companyName: firstNational.legalName
    })
  }
  
  if (charlotteBranch && charlotteBranch.phone) {
    calls.push({
      id: '3',
      name: charlotteBranch.branchName,
      number: charlotteBranch.phone,
      time: '2m ago',
      type: 'missed',
      via: 'SALES HQ',
      timestamp: Date.now() - 120000,
      entityType: 'branch',
      nmlsId: charlotteBranch.nmlsBranchId,
      companyName: firstNational?.legalName,
      licenseStatus: charlotteBranch.licenseStatus
    })
  }
  
  return calls
}

const initialCalls = createInitialCalls()

export default function DeskphonePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCallType, setSelectedCallType] = useState<CallType>('all')
  const [timeFilter, setTimeFilter] = useState('today')
  const [recentCalls, setRecentCalls] = useState<Call[]>(initialCalls)
  
  // Phone state
  const [lastDialedNumber, setLastDialedNumber] = useState<string | null>(null)
  const [isCallActive, setIsCallActive] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isOnHold, setIsOnHold] = useState(false)
  const [muteRing, setMuteRing] = useState(false)
  const [dndEnabled, setDndEnabled] = useState(false)
  const [incomingCall, setIncomingCall] = useState<{
    name?: string
    number: string
  } | null>(null)
  
  // NMLS Caller ID state
  const [currentCallerLookup, setCurrentCallerLookup] = useState<PhoneLookupResult>(null)
  const [selectedCallForDetails, setSelectedCallForDetails] = useState<string | null>(null)

  const { setShowCallBanner } = useCallBanner()

  const handleDial = (number: string) => {
    console.log('Dialing:', number)
    setLastDialedNumber(number)
    setIsCallActive(true)
    
    // Lookup NMLS information for this number
    const lookupResult = lookupPhoneNumber(number, mockMLOs, mockCompanies, mockBranches)
    setCurrentCallerLookup(lookupResult)
    
    // Determine caller name from lookup or contacts
    let callerName = 'Unknown'
    if (lookupResult) {
      if (lookupResult.entityType === 'mlo') {
        const mlo = lookupResult.entity
        callerName = `${mlo.firstName} ${mlo.lastName}`
      } else if (lookupResult.entityType === 'company') {
        callerName = lookupResult.entity.legalName
      } else if (lookupResult.entityType === 'branch') {
        callerName = lookupResult.entity.branchName
      }
    } else {
      const contact = contacts.find(c => c.phone === number)
      if (contact) callerName = contact.name
    }
    
    // Show call banner for outgoing call
    setShowCallBanner(true, {
      name: callerName,
      phoneNumber: number,
      callType: 'Outgoing Voice Call',
      via: 'SALES HQ'
    })
    
    // Simulate call end after some time (for demo purposes)
    setTimeout(() => {
      handleEndCall(number, callerName, lookupResult)
    }, 5000)
  }

  const handleEndCall = (number: string, name: string, lookupResult: PhoneLookupResult) => {
    setIsCallActive(false)
    setIsMuted(false)
    setIsOnHold(false)
    setShowCallBanner(false)
    
    // Build enriched call record
    const newCall: Call = {
      id: Date.now().toString(),
      name: name,
      number: number,
      time: 'Just now',
      type: 'outgoing',
      via: 'SALES HQ',
      timestamp: Date.now()
    }
    
    // Add NMLS enrichment if found
    if (lookupResult) {
      if (lookupResult.entityType === 'mlo') {
        const mlo = lookupResult.entity
        newCall.entityType = 'mlo'
        newCall.nmlsId = mlo.nmlsId
        newCall.licenseStatus = mlo.mloStatus
        if (lookupResult.company) {
          newCall.companyName = lookupResult.company.legalName
        }
      } else if (lookupResult.entityType === 'company') {
        const company = lookupResult.entity
        newCall.entityType = 'company'
        newCall.nmlsId = company.nmlsCompanyId
        newCall.companyName = company.legalName
      } else if (lookupResult.entityType === 'branch') {
        const branch = lookupResult.entity
        newCall.entityType = 'branch'
        newCall.nmlsId = branch.nmlsBranchId
        newCall.licenseStatus = branch.licenseStatus
        newCall.companyName = lookupResult.company.legalName
      }
    }
    
    setRecentCalls(prev => [newCall, ...prev])
    setCurrentCallerLookup(null)
  }

  const handleRedial = () => {
    if (lastDialedNumber) {
      console.log('Redialing:', lastDialedNumber)
      setIsCallActive(true)
      // TODO: Connect to backend - phone.redial()
    }
  }

  const handleAnswerCall = () => {
    console.log('Answering call')
    setIncomingCall(null)
    setIsCallActive(true)
    // TODO: Connect to backend - phone.answer(callId)
  }

  const handleDeclineCall = () => {
    console.log('Declining call')
    setIncomingCall(null)
    // TODO: Connect to backend - phone.reject(callId)
  }

  const handleMuteToggle = () => {
    setIsMuted(!isMuted)
    // TODO: Connect to backend - phone.mute(callId) / phone.unmute(callId)
  }

  const handleHoldToggle = () => {
    setIsOnHold(!isOnHold)
    // TODO: Connect to backend - phone.hold(callId) / phone.unhold(callId)
  }

  const handleMuteRingToggle = () => {
    setMuteRing(!muteRing)
    // TODO: Connect to backend - phone.setMuteRing(!muteRing)
  }

  const handleDndToggle = (enabled: boolean) => {
    setDndEnabled(enabled)
    // TODO: Connect to backend - phone.setDnd(enabled)
  }

  // Demo: Simulate incoming call (remove when backend is connected)
  const simulateIncomingCall = () => {
    if (!dndEnabled) {
      setIncomingCall({
        name: 'Jane Smith',
        number: '+1 234 567 8900'
      })
    }
  }

  // Filter calls by time
  const filterCallsByTime = (calls: Call[]) => {
    const now = Date.now()
    const oneDayAgo = now - 24 * 60 * 60 * 1000
    const twoDaysAgo = now - 2 * 24 * 60 * 60 * 1000
    const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000

    switch (timeFilter) {
      case 'today':
        return calls.filter(call => call.timestamp >= oneDayAgo)
      case 'yesterday':
        return calls.filter(call => call.timestamp >= twoDaysAgo && call.timestamp < oneDayAgo)
      case 'week':
        return calls.filter(call => call.timestamp >= oneWeekAgo)
      default:
        return calls
    }
  }

  // Filter by call type and search query
  const filteredCalls = filterCallsByTime(recentCalls)
    .filter(call => selectedCallType === 'all' || call.type === selectedCallType)
    .filter(call => {
      if (!searchQuery) return true
      return call.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
             call.number.includes(searchQuery)
    })

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50">
      {/* Main Content */}
      <div className="flex flex-1">
        {/* Dialer Section */}
        <div className="flex flex-1 flex-col items-center justify-center p-8">
          <div className="w-full max-w-2xl space-y-6">
            {/* Incoming Call Banner */}
            {incomingCall && (
              <IncomingCallBanner
                callerName={incomingCall.name}
                callerNumber={incomingCall.number}
                muteRing={muteRing}
                onAnswer={handleAnswerCall}
                onDecline={handleDeclineCall}
              />
            )}
            
            {/* Enhanced Caller ID - shown during active call */}
            {currentCallerLookup !== null && (
              <div className="mb-4">
                <EnhancedCallerID
                  lookupResult={currentCallerLookup}
                  phoneNumber={lastDialedNumber || ''}
                  onCreateContact={() => {
                    console.log('Create contact clicked')
                    // TODO: Open create contact modal
                  }}
                />
              </div>
            )}

            {/* Dialpad Panel */}
            <DialpadPanel
              onDial={handleDial}
              onRedial={handleRedial}
              lastDialedNumber={lastDialedNumber}
              isCallActive={isCallActive}
              isMuted={isMuted}
              isOnHold={isOnHold}
              onMuteToggle={handleMuteToggle}
              onHoldToggle={handleHoldToggle}
              muteRing={muteRing}
              onMuteRingToggle={handleMuteRingToggle}
              dndEnabled={dndEnabled}
              onDndToggle={handleDndToggle}
              contacts={contacts}
            />

            {/* Demo Button - Remove when backend is connected */}
            <div className="text-center">
              <Button
                onClick={simulateIncomingCall}
                variant="outline"
                size="sm"
                className="border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 text-[#001A5B]"
              >
                Simulate Incoming Call (Demo)
              </Button>
            </div>
          </div>
        </div>

        {/* Recent Calls Sidebar */}
        <div className="w-[480px] border-l border-gray-200 bg-white shadow-lg overflow-y-auto">
          <div className="p-6">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-[#001A5B] flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                Recents
              </h2>
              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger className="h-auto w-auto border-0 bg-transparent p-0 text-sm text-gray-500 shadow-none hover:text-[#001A5B]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="yesterday">Yesterday</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Search */}
            <div className="mb-4">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search recent calls..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 pl-9 border-[#001A5B]/30 focus:border-[#001A5B]/50 focus:ring-[#001A5B]/50"
                />
              </div>
            </div>

            {/* Call Type Filters */}
            <div className="mb-4 flex flex-wrap gap-2">
              <Button
                variant={selectedCallType === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCallType('all')}
                className={selectedCallType === 'all' ? 'bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-lg' : 'border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 text-[#001A5B]'}
              >
                All
              </Button>
              <Button
                variant={selectedCallType === 'outgoing' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCallType('outgoing')}
                className={selectedCallType === 'outgoing' ? 'bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-lg' : 'border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 text-[#001A5B]'}
              >
                Outgoing
              </Button>
              <Button
                variant={selectedCallType === 'incoming' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCallType('incoming')}
                className={selectedCallType === 'incoming' ? 'bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-lg' : 'border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 text-[#001A5B]'}
              >
                Incoming
              </Button>
              <Button
                variant={selectedCallType === 'missed' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCallType('missed')}
                className={selectedCallType === 'missed' ? 'bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-lg' : 'border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 text-[#001A5B]'}
              >
                Missed
              </Button>
            </div>
            
            {/* Enhanced Caller ID Preview - shown when call selected from history */}
            {selectedCallForDetails && (
              <div className="mb-4">
                <EnhancedCallerID
                  lookupResult={lookupPhoneNumber(
                    recentCalls.find(c => c.id === selectedCallForDetails)?.number || '',
                    mockMLOs,
                    mockCompanies,
                    mockBranches
                  )}
                  phoneNumber={recentCalls.find(c => c.id === selectedCallForDetails)?.number || ''}
                  onCreateContact={() => {
                    console.log('Create contact clicked')
                    // TODO: Open create contact modal
                  }}
                />
              </div>
            )}

            {/* Call List */}
            <div className="space-y-3">
              {filteredCalls.map((call) => {
                const isSelected = selectedCallForDetails === call.id
                
                return (
                  <div
                    key={call.id}
                    onClick={() => setSelectedCallForDetails(isSelected ? null : call.id)}
                    className={`rounded-xl p-4 border shadow-sm transition-all duration-200 cursor-pointer ${
                      isSelected 
                        ? 'border-[#001A5B] bg-[#001A5B]/5 shadow-md' 
                        : 'border-[#001A5B]/30 bg-white hover:shadow-md hover:border-[#001A5B]/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Icon based on entity type */}
                      <div className="flex-shrink-0 mt-1">
                        {call.entityType === 'mlo' ? (
                          <div className={`rounded-full p-2 ${
                            call.type === 'missed' ? 'bg-red-100' :
                            call.type === 'incoming' ? 'bg-green-100' :
                            'bg-blue-100'
                          }`}>
                            <User className={`h-4 w-4 ${
                              call.type === 'missed' ? 'text-red-600' :
                              call.type === 'incoming' ? 'text-green-600' :
                              'text-[#001A5B]'
                            }`} />
                          </div>
                        ) : call.entityType === 'company' ? (
                          <div className={`rounded-full p-2 ${
                            call.type === 'missed' ? 'bg-red-100' :
                            call.type === 'incoming' ? 'bg-green-100' :
                            'bg-purple-100'
                          }`}>
                            <Building2 className={`h-4 w-4 ${
                              call.type === 'missed' ? 'text-red-600' :
                              call.type === 'incoming' ? 'text-green-600' :
                              'text-purple-600'
                            }`} />
                          </div>
                        ) : call.entityType === 'branch' ? (
                          <div className={`rounded-full p-2 ${
                            call.type === 'missed' ? 'bg-red-100' :
                            call.type === 'incoming' ? 'bg-green-100' :
                            'bg-green-100'
                          }`}>
                            <MapPin className={`h-4 w-4 ${
                              call.type === 'missed' ? 'text-red-600' :
                              call.type === 'incoming' ? 'text-green-600' :
                              'text-green-600'
                            }`} />
                          </div>
                        ) : (
                          <div className={`rounded-full p-2 ${
                            call.type === 'missed' ? 'bg-red-100' :
                            call.type === 'incoming' ? 'bg-green-100' :
                            'bg-gray-100'
                          }`}>
                            <Phone className={`h-4 w-4 ${
                              call.type === 'missed' ? 'text-red-600' :
                              call.type === 'incoming' ? 'text-green-600' :
                              'text-gray-600'
                            }`} />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        {/* Header row: Name and time */}
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2 flex-wrap min-w-0">
                            <span className="font-semibold text-[#001A5B] truncate">{call.name}</span>
                            {call.entityType && (
                              <Badge className="bg-blue-100 text-blue-800 border-blue-300 text-xs flex-shrink-0">
                                {call.entityType.toUpperCase()}
                              </Badge>
                            )}
                          </div>
                          <span className="text-xs text-gray-500 flex-shrink-0">{call.time}</span>
                        </div>
                        
                        {/* Phone number */}
                        <div className="text-sm text-gray-600 mb-2">{call.number}</div>
                        
                        {/* Badges row: NMLS ID and License Status */}
                        <div className="flex items-center flex-wrap gap-2 mb-2">
                          {call.nmlsId && (
                            <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-100 border border-gray-200">
                              <Shield className="h-3 w-3 text-gray-600" />
                              <span className="text-xs text-gray-700 font-medium">NMLS #{call.nmlsId}</span>
                            </div>
                          )}
                          {call.licenseStatus && (
                            <Badge 
                              className={`text-xs ${
                                call.licenseStatus === 'active' 
                                  ? 'bg-green-100 text-green-800 border-green-300'
                                  : call.licenseStatus === 'inactive'
                                  ? 'bg-gray-100 text-gray-800 border-gray-300'
                                  : call.licenseStatus === 'suspended'
                                  ? 'bg-red-100 text-red-800 border-red-300'
                                  : 'bg-yellow-100 text-yellow-800 border-yellow-300'
                              }`}
                            >
                              {call.licenseStatus.toUpperCase()}
                            </Badge>
                          )}
                        </div>
                        
                        {/* Company affiliation and via */}
                        <div className="space-y-1">
                          {call.companyName && call.entityType !== 'company' && (
                            <div className="text-xs text-gray-600 flex items-center gap-1">
                              <Building2 className="h-3 w-3 flex-shrink-0" />
                              <span className="truncate">{call.companyName}</span>
                            </div>
                          )}
                          <div className="text-xs text-gray-400">VIA {call.via}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 