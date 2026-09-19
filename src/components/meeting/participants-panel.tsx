'use client'

import { useState } from 'react'
import { X, MoreVertical, Mic, MicOff, VideoOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface ParticipantsPanelProps {
  onClose: () => void
}

interface Participant {
  id: string
  name: string
  avatar?: string
  status: 'active' | 'waiting' | 'connecting'
  isMuted?: boolean
  isVideoOff?: boolean
  isHost?: boolean
}

// Mock participants data
const mockParticipants: Participant[] = [
  {
    id: '1',
    name: 'Antony Wiliam',
    avatar: 'https://i.pravatar.cc/150?img=11',
    status: 'active',
    isMuted: false,
    isVideoOff: false,
    isHost: true
  },
  {
    id: '2',
    name: 'Andrew Waal',
    avatar: 'https://i.pravatar.cc/150?img=12',
    status: 'active',
    isMuted: true,
    isVideoOff: false
  },
  {
    id: '3',
    name: 'Linda Khoury',
    avatar: 'https://i.pravatar.cc/150?img=9',
    status: 'waiting',
    isMuted: false,
    isVideoOff: false
  },
  {
    id: '4',
    name: 'Chaya Patrik',
    avatar: 'https://i.pravatar.cc/150?img=10',
    status: 'waiting',
    isMuted: false,
    isVideoOff: false
  },
  {
    id: '5',
    name: 'Barry Wiliam',
    avatar: 'https://i.pravatar.cc/150?img=13',
    status: 'waiting',
    isMuted: false,
    isVideoOff: false
  }
]

export function ParticipantsPanel({ onClose }: ParticipantsPanelProps) {
  const [participants] = useState<Participant[]>(mockParticipants)

  const activeParticipants = participants.filter(p => p.status === 'active')
  const waitingParticipants = participants.filter(p => p.status === 'waiting')

  return (
    <div className="flex flex-col h-full bg-[#0F1419]">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
        <div>
          <h2 className="text-lg font-semibold">Participants</h2>
          <p className="text-sm text-gray-400">{participants.length} total</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-gray-400 hover:text-white hover:bg-gray-800"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Active Participants */}
        {activeParticipants.length > 0 && (
          <div className="p-4">
            <div className="text-sm font-medium text-gray-400 mb-3">
              In Meeting ({activeParticipants.length})
            </div>
            <div className="space-y-2">
              {activeParticipants.map((participant) => (
                <div
                  key={participant.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800/50 group"
                >
                  <div className="relative">
                    <Image
                      src={participant.avatar || 'https://i.pravatar.cc/150'}
                      alt={participant.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0F1419]"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate flex items-center gap-2">
                      {participant.name}
                      {participant.isHost && (
                        <span className="text-xs bg-blue-600 px-2 py-0.5 rounded">Host</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      {participant.isMuted && (
                        <div className="flex items-center gap-1">
                          <MicOff className="w-3 h-3" />
                        </div>
                      )}
                      {participant.isVideoOff && (
                        <div className="flex items-center gap-1">
                          <VideoOff className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-700"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-gray-800 border-gray-700">
                      <DropdownMenuItem className="text-white hover:bg-gray-700">
                        Pin video
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-white hover:bg-gray-700">
                        Send message
                      </DropdownMenuItem>
                      {!participant.isHost && (
                        <>
                          <DropdownMenuItem className="text-white hover:bg-gray-700">
                            Make host
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-500 hover:bg-gray-700">
                            Remove
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Waiting Participants */}
        {waitingParticipants.length > 0 && (
          <div className="p-4 border-t border-gray-800">
            <div className="text-sm font-medium text-gray-400 mb-3">
              Waiting to Join ({waitingParticipants.length})
            </div>
            <div className="space-y-2">
              {waitingParticipants.map((participant) => (
                <div
                  key={participant.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-800/30"
                >
                  <div className="relative">
                    <Image
                      src={participant.avatar || 'https://i.pravatar.cc/150'}
                      alt={participant.name}
                      width={40}
                      height={40}
                      className="rounded-full opacity-60"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{participant.name}</div>
                    <div className="text-xs text-yellow-500">Waiting to join...</div>
                  </div>
                  <Button
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 text-xs"
                  >
                    Admit
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
