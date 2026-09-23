'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

interface Participant {
  id: string
  name: string
  avatar?: string
  videoImage?: string  // full-tile image shown when video is ON
  status: 'active' | 'waiting' | 'connecting'
  isMuted?: boolean
  isVideoOff?: boolean
  isHost?: boolean
}

interface MeetingContextType {
  participants: Participant[]
  activeParticipants: Participant[]
  waitingParticipants: Participant[]
  pinnedParticipantId: string | null
  admitParticipant: (id: string) => void
  pinParticipant: (id: string) => void
  removeParticipant: (id: string) => void
  toggleParticipantMic: (id: string) => void
  toggleParticipantVideo: (id: string) => void
}

const MeetingContext = createContext<MeetingContextType | undefined>(undefined)

const initialParticipants: Participant[] = [
  {
    id: '1',
    name: 'Sarah Ross',
    avatar: undefined,
    videoImage: '/970a377896fcc089cd52aca7f9b1957da6a72b77.png',
    status: 'active',
    isMuted: false,
    isVideoOff: false,
    isHost: true
  },
  {
    id: '2',
    name: 'Andrew Waal',
    avatar: 'https://i.pravatar.cc/150?img=12',
    videoImage: '/f64870f250b9f8fda967db36ef01246a8a9d4c1c.png',
    status: 'active',
    isMuted: true,
    isVideoOff: false
  },
  {
    id: '3',
    name: 'James Khoury',
    avatar: 'https://i.pravatar.cc/150?img=9',
    videoImage: '/7c75810a766813e10f0be04edb3031820e4a38e5.png',
    status: 'waiting',
    isMuted: false,
    isVideoOff: false
  },
  {
    id: '4',
    name: 'Chaya Patrik',
    avatar: 'https://i.pravatar.cc/150?img=10',
    videoImage: '/950da0217770bc8f75ac760e974b19fd95d8c26f.png',
    status: 'waiting',
    isMuted: false,
    isVideoOff: false
  },
  {
    id: '5',
    name: 'Amara Williams',
    avatar: 'https://i.pravatar.cc/150?img=13',
    videoImage: '/b468c2d51cc9a22e6df2f35fb0518086e4eb9acf.png',
    status: 'waiting',
    isMuted: false,
    isVideoOff: false
  },
  {
    id: '6',
    name: 'Emma Stone',
    avatar: 'https://i.pravatar.cc/150?img=14',
    videoImage: '/e32c9dee130323871952a733b9e9ae347514b93f.png',
    status: 'waiting',
    isMuted: false,
    isVideoOff: false
  },
  {
    id: '7',
    name: 'Jessica Scott',
    avatar: 'https://i.pravatar.cc/150?img=15',
    videoImage: '/d7c73e6b253467cecdd9b53440f64ac76ee94ab1.png',
    status: 'waiting',
    isMuted: false,
    isVideoOff: false
  }
]

export function MeetingProvider({ children }: { children: ReactNode }) {
  const [participants, setParticipants] = useState<Participant[]>(initialParticipants)
  const [pinnedParticipantId, setPinnedParticipantId] = useState<string | null>(null)

  const activeParticipants = participants.filter(p => p.status === 'active')
  const waitingParticipants = participants.filter(p => p.status === 'waiting')

  const admitParticipant = (id: string) => {
    setParticipants(prev =>
      prev.map(p =>
        p.id === id ? { ...p, status: 'active' as const } : p
      )
    )
  }

  const pinParticipant = (id: string) => {
    // Toggle pin - if already pinned, unpin
    setPinnedParticipantId(prev => prev === id ? null : id)
  }

  const removeParticipant = (id: string) => {
    setParticipants(prev => prev.filter(p => p.id !== id))
    // If the removed participant was pinned, clear the pin
    if (pinnedParticipantId === id) {
      setPinnedParticipantId(null)
    }
  }

  const toggleParticipantMic = (id: string) => {
    setParticipants(prev =>
      prev.map(p =>
        p.id === id ? { ...p, isMuted: !p.isMuted } : p
      )
    )
  }

  const toggleParticipantVideo = (id: string) => {
    setParticipants(prev =>
      prev.map(p =>
        p.id === id ? { ...p, isVideoOff: !p.isVideoOff } : p
      )
    )
  }

  return (
    <MeetingContext.Provider
      value={{
        participants,
        activeParticipants,
        waitingParticipants,
        pinnedParticipantId,
        admitParticipant,
        pinParticipant,
        removeParticipant,
        toggleParticipantMic,
        toggleParticipantVideo
      }}
    >
      {children}
    </MeetingContext.Provider>
  )
}

export function useMeeting() {
  const context = useContext(MeetingContext)
  if (context === undefined) {
    throw new Error('useMeeting must be used within a MeetingProvider')
  }
  return context
}
