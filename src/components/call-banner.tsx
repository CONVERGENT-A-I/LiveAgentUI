'use client'

import { Phone, PhoneOff, X } from 'lucide-react'
import { Button } from './ui/button'

interface CallBannerProps {
  phoneNumber: string
  callType: string
  name?: string
  onAccept?: () => void
  onDecline?: () => void
  onEnd?: () => void
  onClose: () => void
}

export function CallBanner({
  phoneNumber,
  callType,
  name,
  onAccept,
  onDecline,
  onEnd,
  onClose,
}: CallBannerProps) {
  const isOutgoing = callType.toLowerCase().includes('outgoing')
  const displayName = name || phoneNumber

  return (
    <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-[#001A5B] to-[#000d2e] text-white p-4 z-50 shadow-lg border-b border-white/10 animate-slide-down">
      <div className="max-w-[1540px] mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="bg-white/10 rounded-full p-2 backdrop-blur-sm">
            <Phone className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold text-white">{displayName}</div>
            <div className="text-sm text-white/70">
              {isOutgoing ? `${callType} · Calling…` : callType}
              {name && phoneNumber ? (
                <span className="ml-2 text-white/50">{phoneNumber}</span>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {isOutgoing ? (
            <Button
              variant="destructive"
              size="sm"
              onClick={onEnd || onClose}
              className="gap-1 bg-red-500 hover:bg-red-600 border-0"
            >
              <PhoneOff className="h-4 w-4" />
              End call
            </Button>
          ) : (
            <>
              <Button
                variant="default"
                size="sm"
                onClick={onAccept}
                className="gap-1 bg-green-500 hover:bg-green-600 text-white border-0"
              >
                <Phone className="h-4 w-4" />
                Accept
              </Button>
              <Button 
                variant="destructive" 
                size="sm" 
                onClick={onDecline}
                className="bg-red-500 hover:bg-red-600 border-0"
              >
                <PhoneOff className="h-4 w-4" />
                Decline
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:text-white hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
