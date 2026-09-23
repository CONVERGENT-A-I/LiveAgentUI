'use client'

import { useState } from 'react'
import { Phone } from 'lucide-react'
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

type CallType = 'all' | 'outgoing' | 'incoming' | 'missed'

interface Call {
  id: string
  name: string
  number: string
  time: string
  type: 'outgoing' | 'incoming' | 'missed'
  via: string
}

const recentCalls: Call[] = [
  {
    id: '1',
    name: 'John Doe',
    number: '+33 213 123 1231',
    time: '1h ago',
    type: 'outgoing',
    via: 'SALES HQ'
  },
  {
    id: '2',
    name: 'Unknown',
    number: '+33 213 123 1231',
    time: '8m ago',
    type: 'incoming',
    via: 'SALES HQ'
  },
  {
    id: '3',
    name: 'Sharon Williams',
    number: '+33 213 123 1231',
    time: '2m ago',
    type: 'missed',
    via: 'SALES HQ'
  }
]

export default function DeskphonePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCallType, setSelectedCallType] = useState<CallType>('all')
  const [timeFilter, setTimeFilter] = useState('today')
  
  // Phone state - will be connected to backend later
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

  const handleDial = (number: string) => {
    console.log('Dialing:', number)
    setLastDialedNumber(number)
    setIsCallActive(true)
    // TODO: Connect to backend - phone.dial(number)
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

  const filteredCalls = recentCalls.filter(
    (call) => selectedCallType === 'all' || call.type === selectedCallType
  )

  return (
    <div className="flex h-screen bg-gray-100">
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
            />

            {/* Demo Button - Remove when backend is connected */}
            <div className="mt-6 text-center">
              <Button
                onClick={simulateIncomingCall}
                variant="outline"
                size="sm"
              >
                Simulate Incoming Call (Demo)
              </Button>
            </div>
          </div>
        </div>

        {/* Recent Calls Sidebar */}
        <div className="w-80 border-l border-gray-200 bg-white">
          <div className="p-4">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-medium">Recents</h2>
              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger className="h-auto w-auto border-0 bg-transparent p-0 text-sm text-gray-500 shadow-none">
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
              <Input
                placeholder="Search calls..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9"
              />
            </div>

            {/* Call Type Filters */}
            <div className="mb-4 flex flex-wrap gap-2">
              <Button
                variant={selectedCallType === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCallType('all')}
              >
                All
              </Button>
              <Button
                variant={selectedCallType === 'outgoing' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCallType('outgoing')}
              >
                Outgoing
              </Button>
              <Button
                variant={selectedCallType === 'incoming' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCallType('incoming')}
              >
                Incoming
              </Button>
              <Button
                variant={selectedCallType === 'missed' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCallType('missed')}
              >
                Missed
              </Button>
            </div>

            {/* Call List */}
            <div className="space-y-3">
              {filteredCalls.map((call) => (
                <div
                  key={call.id}
                  className="flex items-start gap-3 rounded-lg p-2 hover:bg-gray-50"
                >
                  <Phone
                    className={`mt-1 h-4 w-4 ${
                      call.type === 'missed'
                        ? 'text-red-500'
                        : call.type === 'incoming'
                        ? 'text-green-500'
                        : 'text-blue-500'
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        {call.name && (
                          <div className="font-medium text-gray-900">{call.name}</div>
                        )}
                        <div className="text-sm text-gray-500">{call.number}</div>
                        <div className="text-xs text-gray-400">VIA {call.via}</div>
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