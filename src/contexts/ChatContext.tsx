'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import type { Message } from '@/components/chat-drawer'

interface ChatContextType {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  selectedChat: Message | null
  setSelectedChat: (chat: Message | null) => void
  activeTab: 'chat' | 'sms'
  setActiveTab: (tab: 'chat' | 'sms') => void
  pendingNewChatRecipient: string | null
  startNewChatWith: (recipient: string) => void
  clearPendingNewChat: () => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedChat, setSelectedChat] = useState<Message | null>(null)
  const [activeTab, setActiveTab] = useState<'chat' | 'sms'>('chat')
  const [pendingNewChatRecipient, setPendingNewChatRecipient] = useState<string | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  // Load from localStorage after hydration
  useEffect(() => {
    const savedIsOpen = localStorage.getItem('chatIsOpen')
    const savedSelectedChat = localStorage.getItem('chatSelectedChat')
    const savedActiveTab = localStorage.getItem('chatActiveTab')

    if (savedIsOpen) setIsOpen(JSON.parse(savedIsOpen))
    if (savedSelectedChat) setSelectedChat(JSON.parse(savedSelectedChat))
    if (savedActiveTab) setActiveTab(JSON.parse(savedActiveTab))
    
    setIsHydrated(true)
  }, [])

  const startNewChatWith = (recipient: string) => {
    setSelectedChat(null)
    setActiveTab('chat')
    setPendingNewChatRecipient(recipient)
    setIsOpen(true)
  }

  const clearPendingNewChat = () => {
    setPendingNewChatRecipient(null)
  }

  // Save to localStorage when state changes (only after hydration)
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('chatIsOpen', JSON.stringify(isOpen))
      localStorage.setItem('chatSelectedChat', JSON.stringify(selectedChat))
      localStorage.setItem('chatActiveTab', JSON.stringify(activeTab))
    }
  }, [isOpen, selectedChat, activeTab, isHydrated])

  return (
    <ChatContext.Provider value={{
      isOpen,
      setIsOpen,
      selectedChat,
      setSelectedChat,
      activeTab,
      setActiveTab,
      pendingNewChatRecipient,
      startNewChatWith,
      clearPendingNewChat
    }}>
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider')
  }
  return context
} 