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
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chatIsOpen')
      return saved ? JSON.parse(saved) : false
    }
    return false
  })
  
  const [selectedChat, setSelectedChat] = useState<Message | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chatSelectedChat')
      return saved ? JSON.parse(saved) : null
    }
    return null
  })
  
  const [activeTab, setActiveTab] = useState<'chat' | 'sms'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chatActiveTab')
      return saved ? JSON.parse(saved) : 'chat'
    }
    return 'chat'
  })

  const [pendingNewChatRecipient, setPendingNewChatRecipient] = useState<string | null>(null)

  const startNewChatWith = (recipient: string) => {
    setSelectedChat(null)
    setActiveTab('chat')
    setPendingNewChatRecipient(recipient)
    setIsOpen(true)
  }

  const clearPendingNewChat = () => {
    setPendingNewChatRecipient(null)
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('chatIsOpen', JSON.stringify(isOpen))
      localStorage.setItem('chatSelectedChat', JSON.stringify(selectedChat))
      localStorage.setItem('chatActiveTab', JSON.stringify(activeTab))
    }
  }, [isOpen, selectedChat, activeTab])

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