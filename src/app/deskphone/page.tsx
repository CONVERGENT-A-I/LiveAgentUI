'use client'

import { useState } from 'react'
import { Phone, X, Mic, Volume2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCallBanner } from '@/contexts/CallBannerContext'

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
  const [dialPad, setDialPad] = useState('')
  const { setShowCallBanner, setPhoneNumber } = useCallBanner()

  const handleKeyPress = (key: string) => {
    setDialPad(prev => prev + key)
  }

  const handleDelete = () => {
    setDialPad(prev => prev.slice(0, -1))
  }

  const handlePhoneClick = () => {
    setPhoneNumber(dialPad || '+1 123 456 7890')
    setShowCallBanner(true)
  }

  return (
    <div className="flex h-screen bg-gray-100">
     

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Dialer Section */}
        <div className="flex-1 p-8 flex flex-col items-center">
          <div className="w-full max-w-md">
            {/* Search Input */}
            <div className="relative mb-8">
              <input
                type="text"
                placeholder="Enter Name, Phone"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={() => setSearchQuery('')}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Dialer Display */}
            <div className="text-center mb-8">
              <div className="text-3xl font-semibold mb-2">
                {dialPad || 'Enter number'}
              </div>
              {dialPad && (
                <div className="text-sm text-gray-500">
                  Sales HQ +1 501-211-2311
                </div>
              )}
            </div>

            {/* Dial Pad */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((key) => (
                <button
                  key={key}
                  className="aspect-square bg-white rounded-full shadow hover:shadow-md flex items-center justify-center text-xl font-medium transition-shadow"
                  onClick={() => handleKeyPress(key.toString())}
                >
                  {key}
                </button>
              ))}
            </div>

            {/* Call Controls */}
            <div className="flex justify-center space-x-4">
              <Button 
                size="lg" 
                className="rounded-full bg-green-500 hover:bg-green-600 h-16 w-16"
                onClick={handlePhoneClick}
              >
                <Phone className="h-6 w-6" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full h-16 w-16">
                <Mic className="h-6 w-6" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full h-16 w-16">
                <Volume2 className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>

        {/* Recent Calls */}
        <div className="w-80 bg-white border-l border-gray-200">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-medium">Recents</h2>
              <select 
                className="text-sm text-gray-500"
                value="today"
                onChange={() => {}}
              >
                <option value="today">Today</option>
                <option value="yesterday">Yesterday</option>
                <option value="week">This Week</option>
              </select>
            </div>

            {/* Call Type Filters */}
            <div className="flex space-x-2 mb-4">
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
            <div className="space-y-4">
              {recentCalls
                .filter(call => selectedCallType === 'all' || call.type === selectedCallType)
                .map((call) => (
                  <div key={call.id} className="flex items-start space-x-3">
                    <Phone className={`h-4 w-4 mt-1 ${
                      call.type === 'missed' ? 'text-red-500' :
                      call.type === 'incoming' ? 'text-green-500' : 'text-blue-500'
                    }`} />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          {call.name && (
                            <div className="font-medium">{call.name}</div>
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