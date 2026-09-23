'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff, Video, VideoOff, Info, PhoneOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import Image from 'next/image'

type JoinStep = 'welcome' | 'permissions' | 'devices' | 'waiting'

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

export default function MeetingJoinPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<JoinStep>('welcome')
  const [userName, setUserName] = useState('')
  const [cameraAllowed, setCameraAllowed] = useState(false)
  const [micAllowed, setMicAllowed] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)

  const handleContinue = () => {
    if (userName.trim()) {
      setCurrentStep('permissions')
    }
  }

  const handleAllowPermissions = () => {
    setCameraAllowed(true)
    setMicAllowed(true)
    setTimeout(() => {
      setCurrentStep('devices')
    }, 500)
  }

  const handleJoinWaitingRoom = () => {
    setCurrentStep('waiting')
  }

  const handleLeaveMeeting = () => {
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-800">
        <Image
          src="/ConvergentAI_logo_package/ConvergentAI_primary_logo_reverse.svg"
          alt="ConvergentAI"
          width={197}
          height={32}
          priority
          className="h-8 w-auto object-contain"
        />
      </div>

      {/* Waiting Banner - Show only in waiting step, right below header */}
      {currentStep === 'waiting' && (
        <div className="bg-yellow-600/10 border-b border-yellow-600/30 px-6 py-3">
          <div className="flex items-center justify-center gap-3 text-yellow-200">
            <Info className="w-5 h-5" />
            <span className="text-sm font-medium">
              Waiting for the host to let you in
            </span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {currentStep === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-md bg-white rounded-lg p-8 text-gray-900"
            >
              <h1 className="text-2xl font-bold text-center mb-2">Welcome</h1>
              <p className="text-sm text-gray-600 text-center mb-6">
                Enter your name to continue
              </p>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Full name
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter your name here"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleContinue()}
                    className="w-full"
                  />
                </div>

                <Button
                  onClick={handleContinue}
                  disabled={!userName.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Continue
                </Button>

                <p className="text-xs text-center text-gray-500 mt-4">
                  By continuing I agree to ConvergentAI's{' '}
                  <a href="#" className="text-blue-600 hover:underline">
                    Terms of service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-blue-600 hover:underline">
                    Privacy policy
                  </a>
                </p>
              </div>
            </motion.div>
          )}

          {currentStep === 'permissions' && (
            <motion.div
              key="permissions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-3xl bg-white rounded-lg p-8 text-gray-900"
            >
              <h2 className="text-2xl font-bold mb-2">Check Browser Permissions</h2>
              <p className="text-sm text-gray-600 mb-6">
                If you see a popup asking for permission to use these devices, make sure to
                allow access to ConvergentAI.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {/* Left side - Instructions */}
                <div className="space-y-4">
                  <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mic className="w-4 h-4" />
                        <Video className="w-4 h-4" />
                        <span>convergentai.com wants to use your camera and microphone</span>
                      </div>
                      <button className="text-gray-400">×</button>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <Button variant="outline" size="sm" className="text-gray-700">
                        Block
                      </Button>
                      <Button
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700"
                        onClick={handleAllowPermissions}
                      >
                        Allow
                      </Button>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600">
                    ConvergentAI will only have access to your devices while this page is open and
                    you are in a call.
                  </p>
                </div>

                {/* Right side - Preview */}
                <div className="space-y-3">
                  <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                    {cameraAllowed ? (
                      isVideoOn ? (
                        <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
                          <div className="text-6xl opacity-30">👤</div>
                        </div>
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                            <span className="text-4xl font-semibold text-white">
                              {getInitials(userName)}
                            </span>
                          </div>
                        </div>
                      )
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <VideoOff className="w-16 h-16 text-red-400" />
                        <span className="text-sm text-red-400">Camera: Not Allowed yet</span>
                      </div>
                    )}
                  </div>

                  <div
                    className={`flex items-center gap-2 px-4 py-2 rounded ${
                      micAllowed ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {micAllowed ? (
                      <Mic className="w-4 h-4" />
                    ) : (
                      <MicOff className="w-4 h-4" />
                    )}
                    <span className="text-sm">
                      Mic: {micAllowed ? 'Allowed' : 'Not Allowed yet'}
                    </span>
                  </div>

                  <Button
                    onClick={handleAllowPermissions}
                    disabled={cameraAllowed && micAllowed}
                    className="w-full bg-gray-400 hover:bg-gray-500"
                  >
                    Join
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 'devices' && (
            <motion.div
              key="devices"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-2xl bg-white rounded-lg p-8 text-gray-900"
            >
              <h2 className="text-2xl font-bold mb-6">Confirm Devices</h2>

              {/* Video Preview */}
              <div className="aspect-video bg-gray-900 rounded-lg mb-6 relative overflow-hidden">
                {isVideoOn ? (
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
                    <div className="text-8xl opacity-30">👤</div>
                  </div>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <span className="text-6xl font-semibold text-white">
                        {getInitials(userName)}
                      </span>
                    </div>
                  </div>
                )}

                {/* Video controls overlay */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="w-10 h-10 rounded-full bg-gray-700/80 hover:bg-gray-600 flex items-center justify-center"
                  >
                    {isMuted ? (
                      <MicOff className="w-5 h-5 text-white" />
                    ) : (
                      <Mic className="w-5 h-5 text-white" />
                    )}
                  </button>
                  <button
                    onClick={() => setIsVideoOn(!isVideoOn)}
                    className="w-10 h-10 rounded-full bg-gray-700/80 hover:bg-gray-600 flex items-center justify-center"
                  >
                    {isVideoOn ? (
                      <Video className="w-5 h-5 text-white" />
                    ) : (
                      <VideoOff className="w-5 h-5 text-white" />
                    )}
                  </button>
                </div>
              </div>

              {/* Device Selectors */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Microphone</label>
                  <Select defaultValue="default">
                    <SelectTrigger>
                      <SelectValue placeholder="Select microphone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Default - System</SelectItem>
                      <SelectItem value="external">External Microphone</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-1 text-xs text-green-600">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span>OK</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Video</label>
                  <Select defaultValue="default">
                    <SelectTrigger>
                      <SelectValue placeholder="Select camera" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Default - MacOS Camera</SelectItem>
                      <SelectItem value="external">External Camera</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-1 text-xs text-green-600">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span>OK</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Speakers</label>
                  <Select defaultValue="default">
                    <SelectTrigger>
                      <SelectValue placeholder="Select speakers" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">EShare Audio</SelectItem>
                      <SelectItem value="external">External Speakers</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-1 text-xs text-green-600">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span>OK</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleJoinWaitingRoom}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Join
              </Button>
            </motion.div>
          )}

          {currentStep === 'waiting' && (
            <motion.div
              key="waiting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full max-w-2xl"
            >
              {/* Video Tile */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="relative bg-gray-900 rounded-lg overflow-hidden shadow-2xl aspect-video"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  {isVideoOn ? (
                    <div className="w-full h-full relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-9xl opacity-30">👤</div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-[150px] h-[150px] rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <span className="text-5xl font-semibold text-white">
                        {getInitials(userName)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Status Indicators - Top Left */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="bg-gray-700/90 p-2 rounded-full">
                    {isMuted ? (
                      <MicOff className="w-4 h-4" />
                    ) : (
                      <Mic className="w-4 h-4" />
                    )}
                  </div>
                  <div className="bg-gray-700/90 p-2 rounded-full">
                    {isVideoOn ? (
                      <Video className="w-4 h-4" />
                    ) : (
                      <VideoOff className="w-4 h-4" />
                    )}
                  </div>
                </div>

                {/* User Name - Bottom */}
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                  <span className="text-sm font-medium">{userName}</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer - only show on non-waiting steps */}
      {currentStep !== 'waiting' && (
        <div className="px-6 py-4 border-t border-gray-800 text-center">
          <p className="text-xs text-gray-500">
            ConvergentAI © 2026 All Rights Reserved |{' '}
            <a href="#" className="hover:text-gray-400">
              Terms of service
            </a>{' '}
            |{' '}
            <a href="#" className="hover:text-gray-400">
              Privacy Policy
            </a>
          </p>
        </div>
      )}

      {/* Bottom Controls - Show only in waiting step, at the very bottom (footer position) */}
      {currentStep === 'waiting' && (
        <div className="px-6 py-5 border-t border-gray-800 bg-[#0A0E1A]">
          <div className="flex items-center justify-center gap-3">
            {/* Microphone */}
            <div className="relative group">
              <Button
                size="icon"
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
                className={`w-12 h-12 rounded-full transition-all ${
                  !isVideoOn
                    ? 'bg-red-500 hover:bg-red-600'
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
                onClick={() => setIsVideoOn(!isVideoOn)}
              >
                {isVideoOn ? (
                  <Video className="w-5 h-5" />
                ) : (
                  <VideoOff className="w-5 h-5" />
                )}
              </Button>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {isVideoOn ? 'Stop video' : 'Start video'}
              </div>
            </div>

            {/* Leave */}
            <div className="relative group">
              <Button
                size="icon"
                className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-700"
                onClick={handleLeaveMeeting}
              >
                <PhoneOff className="w-5 h-5" />
              </Button>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Leave
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
