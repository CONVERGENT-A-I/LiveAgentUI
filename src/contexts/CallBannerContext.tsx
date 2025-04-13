'use client'

import { createContext, useContext, useState } from 'react'

interface CallDetails {
  name?: string
  phoneNumber: string
  callType: 'Incoming Voice Call' | 'Outgoing Voice Call'
  via?: string
}

interface CallBannerContextType {
  showCallBanner: boolean
  setShowCallBanner: (show: boolean, details?: CallDetails) => void
  phoneNumber?: string
  setPhoneNumber: (number: string) => void
  currentCallDetails?: CallDetails
}

const CallBannerContext = createContext<CallBannerContextType | undefined>(undefined)

export function CallBannerProvider({ children }: { children: React.ReactNode }) {
  const [showCallBanner, setShowCallBannerState] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState<string>()
  const [currentCallDetails, setCurrentCallDetails] = useState<CallDetails>()

  const setShowCallBanner = (show: boolean, details?: CallDetails) => {
    setShowCallBannerState(show)
    if (details) {
      setCurrentCallDetails(details)
    }
  }

  return (
    <CallBannerContext.Provider value={{ 
      showCallBanner, 
      setShowCallBanner,
      phoneNumber,
      setPhoneNumber,
      currentCallDetails
    }}>
      {children}
    </CallBannerContext.Provider>
  )
}

export function useCallBanner() {
  const context = useContext(CallBannerContext)
  if (context === undefined) {
    throw new Error('useCallBanner must be used within a CallBannerProvider')
  }
  return context
} 