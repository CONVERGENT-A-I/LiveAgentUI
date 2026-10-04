'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from './ui/button'
import { MessageCircle, Search, X, Plus, MessageSquare, ChevronDown, ChevronUp, ArrowLeft, Phone, MoreVertical, Check, GripVertical } from 'lucide-react'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Avatar } from './ui/avatar'
import { AvatarImage } from './ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCallBanner } from '@/contexts/CallBannerContext'
import { useChat } from '@/contexts/ChatContext'

export interface Message {
  id: string
  sender: string
  text: string
  time: string
  type: 'chat' | 'sms'
  isNew?: boolean
  unreadCount?: number
  department?: string
  avatar?: string
  messages?: ChatMessage[]
}

interface ChatMessage {
  id: string
  text: string
  time: string
  date?: string
  isOutgoing: boolean
  image?: string
}

const messages: Message[] = [
  {
    id: '1',
    sender: 'Amy Thompson',
    text: 'Yes! I have been trying to say...',
    time: '2s',
    isNew: true,
    type: 'chat',
    department: 'IT',
    avatar: '/avatars/amy.jpg',
    messages: [
      {
        id: '1',
        text: 'Hi',
        time: '3:08 PM',
        date: 'Thu, Mar 22, 2022',
        isOutgoing: false
      },
      {
        id: '2',
        text: 'How are you?',
        time: '3:08 PM',
        isOutgoing: false
      },
      {
        id: '3',
        text: 'Lorem ipsum dolor sit amet, consetetur adipiscing elit, sed do eiusmod tempor',
        time: '3:08 PM',
        isOutgoing: true
      },
      {
        id: '4',
        text: 'Sed do eiusmod tempor',
        time: '3:10 PM',
        date: 'Today',
        isOutgoing: false
      },
      {
        id: '5',
        text: 'Let me check',
        time: '3:10 PM',
        isOutgoing: true
      }
    ]
  },
  {
    id: '2',
    sender: 'John Doe',
    text: 'You: Alright',
    time: '10m',
    type: 'chat',
    department: 'Sales',
    messages: [
      {
        id: '1',
        text: 'Hello John',
        time: '10:04 AM',
        isOutgoing: true
      },
      {
        id: '2',
        text: 'Hi there!',
        time: '10:05 AM',
        isOutgoing: false
      }
    ]
  },
  {
    id: '3',
    sender: '+1123123234',
    text: 'Your verification code: 123456',
    time: '2s',
    type: 'sms',
    unreadCount: 1,
    messages: [
      {
        id: '1',
        text: 'Your verification code: 123456',
        time: '2s',
        isOutgoing: false
      }
    ]
  },
  {
    id: '4',
    sender: '+1987654321',
    text: 'Appointment confirmed for tomorrow at 2 PM',
    time: '5m',
    type: 'sms',
    unreadCount: 1,
    messages: [
      {
        id: '1',
        text: 'Appointment confirmed for tomorrow at 2 PM',
        time: '5m',
        isOutgoing: false
      }
    ]
  },
  {
    id: '5',
    sender: 'Sarah Wilson',
    text: 'Thanks for the update!',
    time: '15m',
    type: 'chat',
    department: 'External',
    messages: [
      {
        id: '1',
        text: 'Thanks for the update!',
        time: '15m',
        isOutgoing: false
      }
    ]
  }
]

// Sample contacts list
const contacts = [
  { id: '1', name: 'Amy Thompson', phone: '+1234567890', department: 'IT' },
  { id: '2', name: 'John Doe', phone: '+1234567891', department: 'Sales' },
  { id: '3', name: 'Sarah Wilson', phone: '+1234567892', department: 'External' },
  { id: '4', name: 'Mike Johnson', phone: '+1234567893', department: 'HR' },
  { id: '5', name: 'Emily Davis', phone: '+1234567894', department: 'Marketing' },
  { id: '6', name: 'David Brown', phone: '+1234567895', department: 'IT' },
  { id: '7', name: 'Lisa Anderson', phone: '+1234567896', department: 'Sales' },
  { id: '8', name: 'Tom Martinez', phone: '+1234567897', department: 'Support' },
]

const ChatDrawer = () => {
  const {
    isOpen,
    setIsOpen,
    selectedChat,
    setSelectedChat,
    activeTab,
    setActiveTab,
    pendingNewChatRecipient,
    clearPendingNewChat,
  } = useChat()

  const [searchQuery, setSearchQuery] = useState('')
  const [newMessageType, setNewMessageType] = useState<'chat' | 'sms' | null>(null)
  const [newMessageText, setNewMessageText] = useState('')
  const [newMessageRecipient, setNewMessageRecipient] = useState('')
  const [currentMessage, setCurrentMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isCallBannerOpen, setIsCallBannerOpen] = useState(false)
  const [showContactDropdown, setShowContactDropdown] = useState(false)
  const [filteredContacts, setFilteredContacts] = useState(contacts)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { setShowCallBanner, setPhoneNumber } = useCallBanner()

  // Dragging state
  const [position, setPosition] = useState<number | null>(null) // null means use default (right-6)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const [hasMoved, setHasMoved] = useState(false) // Track if mouse actually moved
  const draggableRef = useRef<HTMLDivElement>(null)
  const gripRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number | null>(null)

  useEffect(() => {
    if (!pendingNewChatRecipient) return
    setNewMessageType('chat')
    setNewMessageRecipient(pendingNewChatRecipient)
    setNewMessageText('')
    clearPendingNewChat()
  }, [pendingNewChatRecipient, clearPendingNewChat])

  // Handle dragging
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isOpen) return // Don't allow dragging when chat is open
    
    // Only allow dragging from the grip icon area
    if (!gripRef.current?.contains(e.target as Node)) {
      return
    }
    
    e.preventDefault()
    e.stopPropagation()
    
    const rect = draggableRef.current?.getBoundingClientRect()
    if (!rect) return
    
    // Calculate offset from click position to element's left edge
    const offset = e.clientX - rect.left
    setDragOffset(offset)
    setIsDragging(true)
    setHasMoved(false) // Reset movement tracking
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !draggableRef.current) return

    // Mark that the user has moved the mouse
    setHasMoved(true)

    // Cancel any pending animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }

    // Use requestAnimationFrame for smooth 60fps updates
    animationFrameRef.current = requestAnimationFrame(() => {
      if (!draggableRef.current) return

      const buttonWidth = draggableRef.current.offsetWidth
      const windowWidth = window.innerWidth
      
      // Calculate new left position based on mouse position minus offset
      const newLeft = e.clientX - dragOffset
      
      // Constrain to window bounds (with padding)
      const minLeft = 24 // 24px padding from left
      const maxLeft = windowWidth - buttonWidth - 24 // 24px padding from right
      
      const constrainedLeft = Math.max(minLeft, Math.min(maxLeft, newLeft))
      
      setPosition(constrainedLeft)
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
  }

  useEffect(() => {
    if (isDragging) {
      // Prevent text selection while dragging
      document.body.style.userSelect = 'none'
      document.body.style.cursor = 'grabbing'
      
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
      
      return () => {
        document.body.style.userSelect = ''
        document.body.style.cursor = ''
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, dragOffset])

  // Filter contacts based on search
  useEffect(() => {
    const query = newMessageRecipient.toLowerCase()
    if (query) {
      const filtered = contacts.filter(contact => 
        contact.name.toLowerCase().includes(query) || 
        contact.phone.includes(query)
      )
      setFilteredContacts(filtered)
    } else {
      setFilteredContacts(contacts)
    }
  }, [newMessageRecipient])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowContactDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const composingType = newMessageType ?? (pendingNewChatRecipient ? 'chat' : null)
  const recipientValue = newMessageRecipient || pendingNewChatRecipient || ''

  const filteredMessages = messages.filter(message => {
    if (message.type !== activeTab) return false
    if (!searchQuery) return true
    return message.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.text.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const unreadCount = messages.filter(m => m.type === 'sms' && m.unreadCount).length

  const handleNewMessage = (type: 'chat' | 'sms') => {
    setNewMessageType(type)
    setNewMessageText('')
    setNewMessageRecipient('')
    setShowContactDropdown(false)
  }

  const handleContactSelect = (contact: typeof contacts[0]) => {
    if (newMessageType === 'sms') {
      setNewMessageRecipient(contact.phone)
    } else {
      setNewMessageRecipient(contact.name)
    }
    setShowContactDropdown(false)
  }

  const handleRecipientChange = (value: string) => {
    setNewMessageRecipient(value)
    setShowContactDropdown(true)
  }

  const handleSendMessage = () => {
    // Handle sending from existing chat view
    if (selectedChat && currentMessage.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        text: currentMessage,
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        isOutgoing: true
      }
      
      // Add message to the selected chat
      if (selectedChat.messages) {
        selectedChat.messages.push(newMessage)
      } else {
        selectedChat.messages = [newMessage]
      }
      
      setCurrentMessage('')
      return
    }
    
    // Handle sending from new message compose view
    if (composingType && newMessageText.trim() && recipientValue.trim()) {
      const newConversation: Message = {
        id: Date.now().toString(),
        sender: recipientValue,
        text: newMessageText,
        time: 'Just now',
        type: composingType,
        messages: [
          {
            id: Date.now().toString(),
            text: newMessageText,
            time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
            isOutgoing: true
          }
        ]
      }
      
      // Add to messages array (in real app, this would be an API call)
      messages.unshift(newConversation)
      
      // Switch to the new conversation
      setSelectedChat(newConversation)
      setNewMessageType(null)
      setNewMessageText('')
      setNewMessageRecipient('')
    }
  }

  const handleChatSelect = (message: Message) => {
    setSelectedChat(message)
  }

  const handlePhoneClick = () => {
    if (selectedChat) {
      setPhoneNumber(selectedChat.sender)
      setShowCallBanner(true, {
        name: selectedChat.sender,
        phoneNumber: selectedChat.sender,
        callType: 'Outgoing Voice Call',
      })
    }
  }

  // Calculate position styles
  const getPositionStyles = () => {
    if (position !== null) {
      // When open, ensure the 500px drawer fits within viewport
      if (isOpen) {
        const drawerWidth = 500
        const windowWidth = window.innerWidth
        const buttonWidth = draggableRef.current?.offsetWidth || 150
        
        // Calculate if drawer would overflow on the right
        const wouldOverflowRight = position + drawerWidth > windowWidth - 24
        
        // If it would overflow, align drawer to right edge with padding
        if (wouldOverflowRight) {
          return {
            right: '1.5rem', // 24px padding
            left: 'auto',
          }
        }
        
        // Otherwise use the button position
        return {
          left: `${position}px`,
          right: 'auto',
        }
      }
      
      // When closed, use exact position
      return {
        left: `${position}px`,
        right: 'auto',
      }
    }
    // Default position - right corner
    return {
      right: '1.5rem', // right-6 (24px)
      left: 'auto',
    }
  }

  return (
    <div 
      ref={draggableRef}
      className={`fixed z-50 ${isOpen ? 'bottom-0' : 'bottom-5'} ${isDragging ? 'cursor-grabbing' : ''}`}
      style={{
        ...getPositionStyles(),
        transition: isDragging ? 'none' : 'all 0.3s ease',
        willChange: isDragging ? 'transform' : 'auto',
      }}
    >
      {isOpen ? (
        <div className="bg-white rounded-t-2xl shadow-2xl border border-gray-200 w-[500px] flex flex-col h-[600px] overflow-hidden">
          {selectedChat ? (
            <div className="flex flex-col h-full">
              <div className="bg-gradient-to-r from-[#001A5B] to-[#000d2e] p-4 border-b border-[#001A5B]/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedChat(null)}
                      className="text-white hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10 ring-2 ring-white/20">
                        <AvatarImage src={selectedChat.avatar || '/placeholder-avatar.jpg'} />
                      </Avatar>
                      <div>
                        <h2 className="text-white font-semibold">{selectedChat.sender}</h2>
                        {selectedChat.department && (
                          <p className="text-white/70 text-xs">{selectedChat.department}</p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:text-white hover:bg-white/10 rounded-lg transition-all h-9 w-9"
                      onClick={handlePhoneClick}
                    >
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-white hover:text-white hover:bg-white/10 rounded-lg transition-all h-9 w-9"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
                {selectedChat.messages?.map((message: ChatMessage) => (
                  <div key={message.id} className={`flex flex-col ${message.isOutgoing ? 'items-end' : 'items-start'}`}>
                    {message.date && (
                      <div className="text-xs text-gray-400 my-2 text-center w-full">
                        {message.date}
                      </div>
                    )}
                    <div className={`max-w-[75%] ${message.isOutgoing ? 'bg-gradient-to-r from-[#001A5B] to-[#000d2e] text-white rounded-2xl rounded-br-sm shadow-sm' : 'bg-white border border-gray-200 text-gray-900 rounded-2xl rounded-bl-sm shadow-sm'}`}>
                      {message.image ? (
                        <img src={message.image} alt="Chat attachment" className="rounded-xl max-w-[200px]" />
                      ) : (
                        <p className="px-4 py-2.5 text-sm leading-relaxed">{message.text}</p>
                      )}
                    </div>
                    <span className="text-xs text-gray-400 mt-1">{message.time}</span>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-center space-x-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={selectedChat.avatar || '/placeholder-avatar.jpg'} />
                    </Avatar>
                    <span className="text-sm text-gray-500">Typing...</span>
                  </div>
                )}
              </div>
              <div className="p-4 border-t border-gray-200 bg-white">
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Type a message..."
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    className="flex-1 border-gray-300 focus:border-[#001A5B] focus:ring-[#001A5B]/20"
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button
                    onClick={handleSendMessage}
                    className="bg-gradient-to-r from-[#001A5B] to-[#000d2e] hover:shadow-lg transition-all px-6"
                  >
                    Send
                  </Button>
                </div>
              </div>
            </div>
          ) : composingType ? (
            <div className="flex flex-col h-full">
              <div className="bg-gradient-to-r from-[#001A5B] to-[#000d2e] p-4 border-b border-[#001A5B]/20">
                <div className="flex items-center space-x-4 text-white">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setNewMessageType(null)}
                    className="text-white hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <h2 className="text-lg font-semibold">
                    New {composingType === 'sms' ? 'SMS' : 'Chat'}
                  </h2>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="mb-4 relative" ref={dropdownRef}>
                  <div className="mb-2">
                    <label className="text-sm text-gray-600">
                      {composingType === 'sms' ? 'Phone no.' : 'Recipient'}
                    </label>
                  </div>
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder={composingType === 'sms' ? 'Search name, phone' : 'Search name'}
                      value={recipientValue}
                      onChange={(e) => handleRecipientChange(e.target.value)}
                      onFocus={() => setShowContactDropdown(true)}
                      className="pl-8"
                    />
                  </div>
                  
                  {/* Contact Dropdown */}
                  {showContactDropdown && filteredContacts.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {filteredContacts.map((contact) => (
                        <div
                          key={contact.id}
                          className="p-3 hover:bg-gray-50 cursor-pointer border-b last:border-b-0 flex items-center justify-between"
                          onClick={() => handleContactSelect(contact)}
                        >
                          <div>
                            <div className="font-medium text-sm">{contact.name}</div>
                            <div className="text-xs text-gray-500">{contact.phone}</div>
                            <div className="text-xs text-gray-400">{contact.department}</div>
                          </div>
                          {(recipientValue === contact.name || recipientValue.includes(contact.phone)) && (
                            <Check className="h-4 w-4 text-blue-600" />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <label className="text-sm text-gray-600 mb-2 block">
                    Your Message
                  </label>
                  <Textarea
                    placeholder="Enter your message here"
                    value={newMessageText}
                    onChange={(e) => setNewMessageText(e.target.value)}
                    className="h-[200px] resize-none"
                  />
                </div>
                <Button
                  className="mt-4 w-full bg-gradient-to-r from-[#001A5B] to-[#000d2e] hover:shadow-lg transition-all"
                  onClick={handleSendMessage}
                >
                  Send Message
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="bg-gradient-to-r from-[#001A5B] to-[#000d2e] p-4 border-b border-[#001A5B]/20">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex space-x-2">
                    <Button
                      variant={activeTab === 'chat' ? 'secondary' : 'ghost'}
                      size="sm"
                      onClick={() => setActiveTab('chat')}
                      className={`relative rounded-lg transition-all ${activeTab === 'chat' ? 'bg-white/20 text-white hover:bg-white/25' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Chat
                      <span className="absolute -top-1 -right-1 bg-[#001A5B] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-sm border border-white/30">
                        6
                      </span>
                    </Button>
                    <Button
                      variant={activeTab === 'sms' ? 'secondary' : 'ghost'}
                      size="sm"
                      onClick={() => setActiveTab('sms')}
                      className={`relative rounded-lg transition-all ${activeTab === 'sms' ? 'bg-white/20 text-white hover:bg-white/25' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      SMS
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-sm">
                          {unreadCount}
                        </span>
                      )}
                    </Button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-white hover:text-white hover:bg-white/10 rounded-lg transition-all"
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          New
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-[160px] border-gray-200">
                        <DropdownMenuItem onClick={() => handleNewMessage('chat')} className="flex items-center cursor-pointer">
                          <MessageCircle className="h-4 w-4 mr-2 text-[#001A5B]" />
                          <span>New Chat</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleNewMessage('sms')} className="flex items-center cursor-pointer">
                          <MessageSquare className="h-4 w-4 mr-2 text-[#001A5B]" />
                          <span>New SMS</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsOpen(false)}
                      className="text-white hover:text-white hover:bg-white/10 rounded-lg transition-all h-8 w-8 p-0"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="relative">
                  <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
                  <Input
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 h-9 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white/15 focus:border-white/30 rounded-lg"
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {filteredMessages.map((message) => (
                  <div
                    key={message.id}
                    className="p-3.5 border-b border-gray-100 hover:bg-[#001A5B]/5 cursor-pointer flex items-start justify-between transition-colors group"
                    onClick={() => handleChatSelect(message)}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-gray-900 truncate text-sm">{message.sender}</span>
                        {message.isNew && (
                          <span className="bg-[#001A5B]/10 text-[#001A5B] text-xs px-2 py-0.5 rounded-full font-medium">New</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 truncate">{message.text}</p>
                    </div>
                    <span className="text-xs text-gray-400 whitespace-nowrap ml-3 group-hover:text-[#001A5B] transition-colors">{message.time}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      ) : (
        <button
          onMouseDown={handleMouseDown}
          onClick={(e) => {
            // Only open if user didn't drag (just clicked)
            if (!hasMoved) {
              setIsOpen(true)
            }
          }}
          className={`group relative flex items-center gap-2.5 px-4 py-2.5 bg-gradient-to-r from-[#001A5B] to-[#000d2e] hover:from-[#001a5b]/90 hover:to-[#000d2e]/90 text-white rounded-full shadow-lg hover:shadow-xl border border-white/10 ${!isDragging && 'hover:-translate-y-0.5'} active:translate-y-0 cursor-pointer`}
          style={{
            transition: isDragging ? 'box-shadow 0.2s ease' : 'all 0.2s ease',
          }}
        >
          <div 
            ref={gripRef}
            className={`relative flex items-center justify-center ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
            <GripVertical className="h-4 w-4 text-gray-400 group-hover:text-gray-300 transition-colors duration-200 mr-1" />
          </div>
          <div className="relative flex items-center justify-center">
            <MessageSquare className="h-4 w-4 text-sky-300 group-hover:scale-110 transition-transform duration-200" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full ring-2 ring-[#001A5B]" />
          </div>
          <span className="font-medium text-sm tracking-wide">Chat</span>
          {unreadCount > 0 && (
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-bold text-white bg-gradient-to-r from-rose-500 to-red-500 rounded-full shadow-sm">
              {unreadCount}
            </span>
          )}
          <ChevronUp className="h-3.5 w-3.5 text-gray-300 group-hover:text-white group-hover:-translate-y-0.5 transition-all duration-200 ml-0.5" />
        </button>
      )}
    </div>
  )
}

export default ChatDrawer 