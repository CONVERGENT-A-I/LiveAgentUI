'use client'

import { useEffect, useRef } from 'react'
import { Phone, PhoneOff } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface IncomingCallBannerProps {
  callerName?: string
  callerNumber: string
  muteRing?: boolean
  onAnswer: () => void
  onDecline: () => void
}

export function IncomingCallBanner({
  callerName,
  callerNumber,
  muteRing = false,
  onAnswer,
  onDecline,
}: IncomingCallBannerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (muteRing) return

    // Play ringtone
    audioRef.current?.play().catch(() => {
      // Autoplay might be blocked
    })

    return () => {
      audioRef.current?.pause()
    }
  }, [muteRing])

  const initials = (callerName || callerNumber || '?')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="mx-auto mb-6 max-w-lg rounded-xl border border-[#001A5B]/30 bg-gradient-to-br from-[#001A5B] to-[#000d2e] p-5 shadow-lg animate-pulse">
      <audio ref={audioRef} src="/sounds/ringtone.mp3" loop />

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-sm font-bold text-white border-2 border-white/30">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-white text-lg truncate">
              {callerName || 'Unknown Caller'}
            </p>
            <p className="text-sm text-white/70">
              {callerNumber}
            </p>
            <p className="text-xs text-white/50 mt-0.5">
              Incoming call{muteRing && ' · ring muted'}
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <Button
            variant="destructive"
            size="sm"
            onClick={onDecline}
            className="gap-1 bg-red-500 hover:bg-red-600 border-0"
          >
            <PhoneOff className="h-4 w-4" />
            Decline
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={onAnswer}
            className="gap-1 bg-green-500 hover:bg-green-600 border-0"
          >
            <Phone className="h-4 w-4" />
            Answer
          </Button>
        </div>
      </div>
    </div>
  )
}
