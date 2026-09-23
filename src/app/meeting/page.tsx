'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { 
  Mic, 
  MicOff, 
  Video as VideoIcon, 
  VideoOff, 
  Monitor, 
  Phone, 
  Settings, 
  MessageSquare,
  Users,
  MoreVertical,
  PhoneOff,
  Copy,
  Check,
  X,
  Pin
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Image from 'next/image'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { InvitePanel } from '@/components/meeting/invite-panel'
import { ParticipantsPanel } from '@/components/meeting/participants-panel'
import { ChatPanel } from '@/components/meeting/chat-panel'
import { MeetingProvider, useMeeting } from '@/contexts/MeetingContext'

// Helper function to get initials from name
const getInitials = (name: string) => {
  const words = name.trim().split(' ').filter(word => word.length > 0)
  
  if (words.length === 0) {
    return '??' // Fallback for empty name
  } else if (words.length === 1) {
    // Single word: first 2 letters
    return words[0].slice(0, 2).toUpperCase()
  } else {
    // 2+ words: initials of first 2 words
    return (words[0][0] + words[1][0]).toUpperCase()
  }
}

// Helper function to display name with (You) for host
const getDisplayName = (participant: { name: string; isHost?: boolean }) => {
  return participant.isHost ? `${participant.name} (You)` : participant.name
}

// Animation variants
const videoTileVariants = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3, ease: 'easeIn' as const } }
}

const pinTransitionVariants = {
  pinned: { 
    scale: [1, 1.05, 1], 
    transition: { duration: 0.5, ease: 'easeInOut' as const } 
  }
}

function MeetingContent() {
  const { 
    activeParticipants, 
    pinnedParticipantId, 
    pinParticipant, 
    removeParticipant,
    toggleParticipantMic,
    toggleParticipantVideo 
  } = useMeeting()
  
  // Get host participant (id: '1')
  const hostParticipant = activeParticipants.find(p => p.isHost)
  const isMuted = hostParticipant?.isMuted || false
  const isVideoOn = !hostParticipant?.isVideoOff
  const [isScreenSharing, setIsScreenSharing] = useState(false)
  const [showInvitePanel, setShowInvitePanel] = useState(true)
  const [showParticipants, setShowParticipants] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [meetingLink] = useState('https://meeting.convergentai.com/23HjQK3')
  const [linkCopied, setLinkCopied] = useState(false)
  const [pinAnimationKey, setPinAnimationKey] = useState(0)

  // Trigger animation when pin changes
  useEffect(() => {
    if (pinnedParticipantId) {
      setPinAnimationKey(prev => prev + 1)
    }
  }, [pinnedParticipantId])

  const handleCopyLink = () => {
    navigator.clipboard.writeText(meetingLink)
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2000)
  }

  const handleEndCall = () => {
    // Navigate back to dashboard or show confirmation
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/ConvergentAI_logo_package/ConvergentAI_primary_logo_reverse.svg"
              alt="ConvergentAI"
              width={172}
              height={28}
              priority
              className="h-7 w-auto object-contain"
            />
            <div className="h-5 w-px bg-gray-700 mx-1" />
            <div>
              <div className="text-sm font-medium">Quick Catchup</div>
              <div className="text-xs text-gray-400">ID: CAI-1223-HB</div>
            </div>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-gray-800 rounded text-xs">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span>0:08</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            Room
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            Transaction Type
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            eSign
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-blue-500 hover:text-blue-400 hover:bg-gray-800"
            onClick={() => setShowInvitePanel(!showInvitePanel)}
          >
            Invite
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Area */}
        <div className="flex-1 flex items-center justify-center p-6">
          <LayoutGroup>
            <AnimatePresence mode="wait">
              {activeParticipants.length === 1 ? (
                /* Single participant view */
                <motion.div
                  key="single-participant"
                  layoutId={`participant-${activeParticipants[0].id}`}
                  variants={videoTileVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="relative w-full max-w-4xl aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-2xl"
                >
              {activeParticipants[0].isVideoOff ? (
                /* Video OFF: dark bg + centered circle avatar */
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    {activeParticipants[0].avatar ? (
                      <Image
                        src={activeParticipants[0].avatar}
                        alt={activeParticipants[0].name}
                        width={200}
                        height={200}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-[200px] h-[200px] rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                        <span className="text-6xl font-semibold text-white">
                          {getInitials(activeParticipants[0].name)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Video ON: local image fills full tile */
                activeParticipants[0].videoImage ? (
                  <Image
                    src={activeParticipants[0].videoImage}
                    alt={activeParticipants[0].name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                    <span className="text-8xl font-bold text-white/30">{getInitials(activeParticipants[0].name)}</span>
                  </div>
                )
              )}
              
              {/* Static indicators - always visible */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <div className="bg-gray-700/90 p-2 rounded-full">
                  {activeParticipants[0].isMuted ? (
                    <MicOff className="w-4 h-4" />
                  ) : (
                    <Mic className="w-4 h-4" />
                  )}
                </div>
                <div className="bg-gray-700/90 p-2 rounded-full">
                  {activeParticipants[0].isVideoOff ? (
                    <VideoOff className="w-4 h-4" />
                  ) : (
                    <VideoIcon className="w-4 h-4" />
                  )}
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center gap-2">
                <span className="text-sm font-medium">{getDisplayName(activeParticipants[0])}</span>
                {activeParticipants[0].isHost && (
                  <span className="text-xs bg-blue-600 px-2 py-0.5 rounded">Host</span>
                )}
              </div>
            </motion.div>
          ) : activeParticipants.length === 2 ? (
            /* 2 people - Equal split */
            <motion.div
              key="two-participants"
              layout
              className="w-full h-full grid grid-cols-2 gap-4"
            >
              <AnimatePresence>
                {activeParticipants.map((participant) => (
                  <motion.div
                    key={participant.id}
                    layoutId={`participant-${participant.id}`}
                    variants={videoTileVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="relative bg-gray-900 rounded-lg overflow-hidden shadow-2xl group"
                  >
                  {participant.isVideoOff ? (
                    /* Video OFF: dark bg + centered circle avatar */
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        {participant.avatar ? (
                          <Image
                            src={participant.avatar}
                            alt={participant.name}
                            width={150}
                            height={150}
                            className="rounded-full"
                          />
                        ) : (
                          <div className="w-[150px] h-[150px] rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                            <span className="text-5xl font-semibold text-white">
                              {getInitials(participant.name)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Video ON: local image fills full tile */
                    participant.videoImage ? (
                      <Image
                        src={participant.videoImage}
                        alt={participant.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                        <span className="text-6xl font-bold text-white/30">{getInitials(participant.name)}</span>
                      </div>
                    )
                  )}
                  
                  {/* Static indicators - always visible */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <div className="bg-gray-700/90 p-2 rounded-full">
                      {participant.isMuted ? (
                        <MicOff className="w-4 h-4" />
                      ) : (
                        <Mic className="w-4 h-4" />
                      )}
                    </div>
                    <div className="bg-gray-700/90 p-2 rounded-full">
                      {participant.isVideoOff ? (
                        <VideoOff className="w-4 h-4" />
                      ) : (
                        <VideoIcon className="w-4 h-4" />
                      )}
                    </div>
                  </div>

                  {/* Hover controls - only for non-host */}
                  {!participant.isHost && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 bg-black/60 hover:bg-black/80"
                          onClick={() => toggleParticipantMic(participant.id)}
                        >
                          {participant.isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 bg-black/60 hover:bg-black/80"
                          onClick={() => toggleParticipantVideo(participant.id)}
                        >
                          {participant.isVideoOff ? <VideoOff className="w-4 h-4" /> : <VideoIcon className="w-4 h-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 bg-black/60 hover:bg-black/80"
                          onClick={() => pinParticipant(participant.id)}
                        >
                          <Pin className={`w-4 h-4 ${pinnedParticipantId === participant.id ? 'text-purple-400' : ''}`} />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-9 w-9 bg-black/60 hover:bg-black/80">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-gray-800 border-gray-700">
                            <DropdownMenuItem 
                              className="text-red-500 hover:bg-gray-700 cursor-pointer"
                              onClick={() => removeParticipant(participant.id)}
                            >
                              Remove from meeting
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  )}
                  
                  <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center gap-2">
                    <span className="text-sm font-medium">{getDisplayName(participant)}</span>
                    {participant.isHost && (
                      <span className="text-xs bg-blue-600 px-2 py-0.5 rounded">Host</span>
                    )}
                  </div>
                </motion.div>
              ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* 3+ people - Dynamic split based on count */
            <motion.div
              key="multiple-participants"
              layout
              className="w-full h-full flex gap-4"
            >
              {(() => {
                // Determine which participant shows in main view
                const mainParticipant = pinnedParticipantId
                  ? activeParticipants.find(p => p.id === pinnedParticipantId) || activeParticipants[0]
                  : activeParticipants[0]
                
                // Get remaining participants (all except the main one)
                const otherParticipants = activeParticipants.filter(p => p.id !== mainParticipant.id)

                return (
                  <>
                    {/* Main participant (left - dynamic width) */}
                    <motion.div
                      key={`main-${mainParticipant.id}-${pinAnimationKey}`}
                      layoutId={`participant-${mainParticipant.id}`}
                      variants={videoTileVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      layout
                      transition={{ 
                        layout: { duration: 0.5, ease: 'easeInOut' },
                        opacity: { duration: 0.3 }
                      }}
                      className={`relative bg-gray-900 rounded-lg overflow-hidden shadow-2xl group ${
                        activeParticipants.length === 3 ? 'w-1/2' : // 50% for 3 people
                        activeParticipants.length === 4 || activeParticipants.length === 5 ? 'w-[40%]' : // 40% for 4-5 people
                        'w-[65%]' // 65% for 6+ people
                      }`}
                    >
                      {mainParticipant.isVideoOff ? (
                        /* Video OFF: dark bg + centered circle avatar */
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            {mainParticipant.avatar ? (
                              <Image
                                src={mainParticipant.avatar}
                                alt={mainParticipant.name}
                                width={180}
                                height={180}
                                className="rounded-full"
                              />
                            ) : (
                              <div className="w-[180px] h-[180px] rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                                <span className="text-5xl font-semibold text-white">
                                  {getInitials(mainParticipant.name)}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        /* Video ON: local image fills full tile */
                        mainParticipant.videoImage ? (
                          <Image
                            src={mainParticipant.videoImage}
                            alt={mainParticipant.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                            <span className="text-7xl font-bold text-white/30">{getInitials(mainParticipant.name)}</span>
                          </div>
                        )
                      )}
                      
                      {/* Static indicators - always visible */}
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <div className="bg-gray-700/90 p-2 rounded-full">
                          {mainParticipant.isMuted ? (
                            <MicOff className="w-4 h-4" />
                          ) : (
                            <Mic className="w-4 h-4" />
                          )}
                        </div>
                        <div className="bg-gray-700/90 p-2 rounded-full">
                          {mainParticipant.isVideoOff ? (
                            <VideoOff className="w-4 h-4" />
                          ) : (
                            <VideoIcon className="w-4 h-4" />
                          )}
                        </div>
                      </div>

                      {/* Hover controls - only for non-host */}
                      {!mainParticipant.isHost && (
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-9 w-9 bg-black/60 hover:bg-black/80"
                              onClick={() => toggleParticipantMic(mainParticipant.id)}
                            >
                              {mainParticipant.isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-9 w-9 bg-black/60 hover:bg-black/80"
                              onClick={() => toggleParticipantVideo(mainParticipant.id)}
                            >
                              {mainParticipant.isVideoOff ? <VideoOff className="w-4 h-4" /> : <VideoIcon className="w-4 h-4" />}
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-9 w-9 bg-black/60 hover:bg-black/80"
                              onClick={() => pinParticipant(mainParticipant.id)}
                            >
                              <Pin className={`w-4 h-4 ${pinnedParticipantId === mainParticipant.id ? 'text-purple-400' : ''}`} />
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-9 w-9 bg-black/60 hover:bg-black/80">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-gray-800 border-gray-700">
                                <DropdownMenuItem 
                                  className="text-red-500 hover:bg-gray-700 cursor-pointer"
                                  onClick={() => removeParticipant(mainParticipant.id)}
                                >
                                  Remove from meeting
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      )}
                      
                      <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center gap-2">
                        <span className="text-sm font-medium">{getDisplayName(mainParticipant)}</span>
                        {mainParticipant.isHost && (
                          <span className="text-xs bg-blue-600 px-2 py-0.5 rounded">Host</span>
                        )}
                        {pinnedParticipantId === mainParticipant.id && (
                          <span className="text-xs bg-purple-600 px-2 py-0.5 rounded">Pinned</span>
                        )}
                      </div>
                    </motion.div>

                    {/* Other participants (right - dynamic width) */}
                    <motion.div
                      layout
                      transition={{ layout: { duration: 0.5, ease: 'easeInOut' } }}
                      className={`flex flex-col gap-4 ${
                        activeParticipants.length === 3 ? 'w-1/2' : // 50% for 3 people
                        activeParticipants.length === 4 || activeParticipants.length === 5 ? 'w-[60%]' : // 60% for 4-5 people
                        'w-[35%]' // 35% for 6+ people
                      }`}
                    >
                      <div className={`grid gap-4 flex-1 ${
                        activeParticipants.length === 3 ? 'grid-cols-1 grid-rows-2' :
                        activeParticipants.length === 4 ? 'grid-cols-2 grid-rows-2' :
                        'grid-cols-2'
                      }`}>
                        <AnimatePresence mode="popLayout">
                          {otherParticipants.map((participant) => (
                            <motion.div
                              key={participant.id}
                              layoutId={`participant-${participant.id}`}
                              variants={videoTileVariants}
                              initial="initial"
                              animate="animate"
                              exit="exit"
                              layout
                              transition={{ 
                                layout: { duration: 0.5, ease: 'easeInOut' },
                                opacity: { duration: 0.3 }
                              }}
                              className="relative bg-gray-900 rounded-lg overflow-hidden shadow-xl group"
                            >
                            {participant.isVideoOff ? (
                              /* Video OFF: dark bg + centered circle avatar */
                              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                  {participant.avatar ? (
                                    <Image
                                      src={participant.avatar}
                                      alt={participant.name}
                                      width={100}
                                      height={100}
                                      className="rounded-full"
                                    />
                                  ) : (
                                    <div className="w-[100px] h-[100px] rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                                      <span className="text-3xl font-semibold text-white">
                                        {getInitials(participant.name)}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            ) : (
                              /* Video ON: local image fills full tile */
                              participant.videoImage ? (
                                <Image
                                  src={participant.videoImage}
                                  alt={participant.name}
                                  fill
                                  className="object-cover"
                                />
                              ) : (
                                <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                                  <span className="text-4xl font-bold text-white/30">{getInitials(participant.name)}</span>
                                </div>
                              )
                            )}
                            
                            {/* Static indicators - always visible */}
                            <div className="absolute top-2 left-2 flex items-center gap-1">
                              <div className="bg-gray-700/90 p-1.5 rounded-full">
                                {participant.isMuted ? (
                                  <MicOff className="w-3 h-3" />
                                ) : (
                                  <Mic className="w-3 h-3" />
                                )}
                              </div>
                              <div className="bg-gray-700/90 p-1.5 rounded-full">
                                {participant.isVideoOff ? (
                                  <VideoOff className="w-3 h-3" />
                                ) : (
                                  <VideoIcon className="w-3 h-3" />
                                )}
                              </div>
                            </div>

                            {/* Hover controls - only for non-host */}
                            {!participant.isHost && (
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                                <div className="flex items-center gap-1">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7 bg-black/60 hover:bg-black/80"
                                    onClick={() => toggleParticipantMic(participant.id)}
                                  >
                                    {participant.isMuted ? <MicOff className="w-3 h-3" /> : <Mic className="w-3 h-3" />}
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7 bg-black/60 hover:bg-black/80"
                                    onClick={() => toggleParticipantVideo(participant.id)}
                                  >
                                    {participant.isVideoOff ? <VideoOff className="w-3 h-3" /> : <VideoIcon className="w-3 h-3" />}
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7 bg-black/60 hover:bg-black/80"
                                    onClick={() => pinParticipant(participant.id)}
                                  >
                                    <Pin className={`w-3 h-3 ${pinnedParticipantId === participant.id ? 'text-purple-400' : ''}`} />
                                  </Button>
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button variant="ghost" size="icon" className="h-7 w-7 bg-black/60 hover:bg-black/80">
                                        <MoreVertical className="w-3 h-3" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="bg-gray-800 border-gray-700">
                                      <DropdownMenuItem 
                                        className="text-red-500 hover:bg-gray-700 cursor-pointer"
                                        onClick={() => removeParticipant(participant.id)}
                                      >
                                        Remove from meeting
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </div>
                              </div>
                            )}
                            
                            <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded">
                              <span className="text-xs font-medium">{getDisplayName(participant)}</span>
                            </div>
                          </motion.div>
                        ))}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  </>
                )
              })()}
            </motion.div>
          )}
          </AnimatePresence>
          </LayoutGroup>
        </div>

        {/* Right Panel - Invite/Participants */}
        {showInvitePanel && (
          <div className="w-[480px] border-l border-gray-800 flex flex-col">
            <InvitePanel
              meetingLink={meetingLink}
              onCopyLink={handleCopyLink}
              linkCopied={linkCopied}
              onClose={() => setShowInvitePanel(false)}
            />
          </div>
        )}

        {showParticipants && (
          <div className="w-[380px] border-l border-gray-800 flex flex-col">
            <ParticipantsPanel onClose={() => setShowParticipants(false)} />
          </div>
        )}

        {showChat && (
          <div className="w-[400px] border-l border-gray-800 flex flex-col">
            <ChatPanel onClose={() => setShowChat(false)} />
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="px-6 py-5 border-t border-gray-800 bg-[#0A0E1A]">
        <div className="flex items-center justify-center gap-3">
          {/* Microphone */}
          <div className="relative group">
            <Button
              size="icon"
              variant={isMuted ? "destructive" : "secondary"}
              className={`w-12 h-12 rounded-full transition-all ${
                isMuted 
                  ? 'bg-red-500 hover:bg-red-600' 
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
              onClick={() => hostParticipant && toggleParticipantMic(hostParticipant.id)}
            >
              {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </Button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {isMuted ? 'Unmute' : 'Mute'}
            </div>
          </div>

          {/* Video */}
          <div className="relative group">
            <Button
              size="icon"
              variant={!isVideoOn ? "destructive" : "secondary"}
              className={`w-12 h-12 rounded-full transition-all ${
                !isVideoOn 
                  ? 'bg-red-500 hover:bg-red-600' 
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
              onClick={() => hostParticipant && toggleParticipantVideo(hostParticipant.id)}
            >
              {isVideoOn ? <VideoIcon className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </Button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {isVideoOn ? 'Stop video' : 'Start video'}
            </div>
          </div>

          {/* Screen Share */}
          <div className="relative group">
            <Button
              size="icon"
              variant="secondary"
              className={`w-12 h-12 rounded-full transition-all ${
                isScreenSharing 
                  ? 'bg-blue-500 hover:bg-blue-600' 
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
              onClick={() => setIsScreenSharing(!isScreenSharing)}
            >
              <Monitor className="w-5 h-5" />
            </Button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {isScreenSharing ? 'Stop sharing' : 'Share screen'}
            </div>
          </div>

          {/* Participants */}
          <div className="relative group">
            <Button
              size="icon"
              variant="secondary"
              className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gray-600 transition-all"
              onClick={() => setShowParticipants(!showParticipants)}
            >
              <Users className="w-5 h-5" />
            </Button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Participants
            </div>
          </div>

          {/* Chat */}
          <div className="relative group">
            <Button
              size="icon"
              variant="secondary"
              className={`w-12 h-12 rounded-full transition-all ${
                showChat
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
              onClick={() => setShowChat(!showChat)}
            >
              <MessageSquare className="w-5 h-5" />
            </Button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Chat
            </div>
          </div>

          {/* More Options */}
          <div className="relative group">
            <Button
              size="icon"
              variant="secondary"
              className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gray-600 transition-all"
            >
              <MoreVertical className="w-5 h-5" />
            </Button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              More
            </div>
          </div>

          {/* End Call */}
          <div className="relative group">
            <Button
              size="icon"
              variant="destructive"
              className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 transition-all"
              onClick={handleEndCall}
            >
              <PhoneOff className="w-5 h-5" />
            </Button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              End call
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


export default function MeetingPage() {
  return (
    <MeetingProvider>
      <MeetingContent />
    </MeetingProvider>
  )
}
