'use client'

import { useState } from 'react'
import { Phone, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DialpadPanel } from '@/components/deskphone/dialpad-panel'
import { IncomingCallBanner } from '@/components/deskphone/incoming-call-banner'
import { useCallBanner } from '@/contexts/CallBannerContext'

type CallType = 'all' | 'outgoing' | 'incoming' | 'missed'

interface Call {
  id: string
  name: string
  number: string
  time: string
  type: 'outgoing' | 'incoming' | 'missed'
  via: string
  timestamp: number // For filtering by date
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

const initialCalls: Call[] = [
  {
    id: '1',
    name: 'John Doe',
    number: '+33 213 123 1231',
    time: '1h ago',
    type: 'outgoing',
    via: 'SALES HQ',
    timestamp: Date.now() - 3600000 // 1 hour ago
  },
  {
    id: '2',
    name: 'Unknown',
    number: '+33 213 123 1231',
    time: '8m ago',
    type: 'incoming',
    via: 'SALES HQ',
    timestamp: Date.now() - 480000 // 8 minutes ago
  },
  {
    id: '3',
    name: 'Sharon Williams',
    number: '+33 213 123 1231',
    time: '2m ago',
    type: 'missed',
    via: 'SALES HQ',
    timestamp: Date.now() - 120000 // 2 minutes ago
  }
]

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

  const { setShowCallBanner } = useCallBanner()

  const handleDial = (number: string) => {
    console.log('Dialing:', number)
    setLastDialedNumber(number)
    setIsCallActive(true)
    
    // Show call banner for outgoing call
    const contactName = contacts.find(c => c.phone === number)?.name
    setShowCallBanner(true, {
      name: contactName,
      phoneNumber: number,
      callType: 'Outgoing Voice Call',
      via: 'SALES HQ'
    })
    
    // Simulate call end after some time (for demo purposes)
    setTimeout(() => {
      handleEndCall(number, contactName || 'Unknown')
    }, 5000)
  }

  const handleEndCall = (number: string, name: string) => {
    setIsCallActive(false)
    setIsMuted(false)
    setIsOnHold(false)
    setShowCallBanner(false)
    
    // Add to recent calls
    const newCall: Call = {
      id: Date.now().toString(),
      name: name,
      number: number,
      time: 'Just now',
      type: 'outgoing',
      via: 'SALES HQ',
      timestamp: Date.now()
    }
    
    setRecentCalls(prev => [newCall, ...prev])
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
          <div className="w-full max-w-2xl">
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
            <div className="mt-6 text-center">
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
        <div className="w-80 border-l border-gray-200 bg-white shadow-lg">
          <div className="p-4">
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

            {/* Call List */}
            <div className="space-y-2">
              {filteredCalls.map((call) => (
                <div
                  key={call.id}
                  className="flex items-start gap-3 rounded-xl p-3 border border-[#001A5B]/30 shadow-sm hover:shadow-md hover:border-[#001A5B]/50 transition-all duration-200 bg-white"
                >
                  <Phone
                    className={`mt-1 h-4 w-4 ${
                      call.type === 'missed'
                        ? 'text-red-500'
                        : call.type === 'incoming'
                        ? 'text-green-500'
                        : 'text-[#001A5B]'
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        {call.name && (
                          <div className="font-medium text-[#001A5B]">{call.name}</div>
                        )}
                        <div className="text-sm text-gray-600">{call.number}</div>
                        <div className="text-xs text-gray-400 mt-0.5">VIA {call.via}</div>
                      </div>
                      <div className="text-sm text-gray-500">{call.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 