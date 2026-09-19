'use client'

import { useState } from 'react'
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
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { InvitePanel } from '@/components/meeting/invite-panel'
import { ParticipantsPanel } from '@/components/meeting/participants-panel'
import { ChatPanel } from '@/components/meeting/chat-panel'

export default function MeetingPage() {
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isScreenSharing, setIsScreenSharing] = useState(false)
  const [showInvitePanel, setShowInvitePanel] = useState(true)
  const [showParticipants, setShowParticipants] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [meetingLink] = useState('https://meeting.wrapme.com/23HjQK3')
  const [linkCopied, setLinkCopied] = useState(false)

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
          <div className="flex items-center gap-2">
            <div className="text-xl font-bold text-blue-500">WM</div>
            <div>
              <div className="text-sm font-medium">Quick Catchup</div>
              <div className="text-xs text-gray-400">ID: WM-1223-HB</div>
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
          <div className="relative w-full max-w-4xl aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
            {/* Placeholder for video - in real implementation, this would be video stream */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              {isVideoOn ? (
                <div className="w-full h-full bg-gray-800 flex items-center justify-center relative">
                  {/* Simulated video feed background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
                  <div className="relative text-8xl opacity-30">👤</div>
                  
                  {/* User name overlay */}
                  <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                    <span className="text-sm font-medium">You</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center">
                    <VideoOff className="w-10 h-10 text-gray-500" />
                  </div>
                  <span className="text-sm text-gray-400">Camera is off</span>
                </div>
              )}
            </div>

            {/* Video Controls Overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  className="bg-gray-800/80 hover:bg-gray-700/80 backdrop-blur-sm text-white"
                >
                  <MessageSquare className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="bg-gray-800/80 hover:bg-gray-700/80 backdrop-blur-sm text-white"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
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
              onClick={() => setIsMuted(!isMuted)}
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
              onClick={() => setIsVideoOn(!isVideoOn)}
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
