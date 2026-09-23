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
    <div className="mx-auto mb-4 flex max-w-lg items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <audio ref={audioRef} src="/sounds/ringtone.mp3" loop />

      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
          {initials}
        </div>
        <div>
          <p className="font-semibold text-gray-900">
            {callerName || callerNumber}
          </p>
          <p className="text-sm text-gray-500">
            {callerNumber} · incoming
            {muteRing && ' · ring muted'}
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          variant="destructive"
          size="sm"
          onClick={onDecline}
          className="gap-1"
        >
          <PhoneOff className="h-4 w-4" />
          Decline
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={onAnswer}
          className="gap-1 bg-green-500 hover:bg-green-600"
        >
          <Phone className="h-4 w-4" />
          Answer
        </Button>
      </div>
    </div>
  )
}
