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
    <div className="fixed top-0 left-0 right-0 bg-[#1A2A40] text-white p-4 z-50 animate-slide-down">
      <div className="max-w-[1540px] mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Phone className="h-5 w-5" />
          <div>
            <div className="font-medium">{displayName}</div>
            <div className="text-sm text-gray-300">
              {isOutgoing ? `${callType} · Calling…` : callType}
              {name && phoneNumber ? (
                <span className="ml-2 text-gray-400">{phoneNumber}</span>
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
              className="gap-1"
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
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                Accept
              </Button>
              <Button variant="destructive" size="sm" onClick={onDecline}>
                Decline
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:text-white hover:bg-[#2B4465]"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
