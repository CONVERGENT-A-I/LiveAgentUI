'use client'

import { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { MessageCircle, Search, X, Plus, MessageSquare, ChevronDown, ChevronUp, ArrowLeft, Phone, MoreVertical } from 'lucide-react'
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
  const { setShowCallBanner, setPhoneNumber } = useCallBanner()

  useEffect(() => {
    if (!pendingNewChatRecipient) return
    setNewMessageType('chat')
    setNewMessageRecipient(pendingNewChatRecipient)
    setNewMessageText('')
    clearPendingNewChat()
  }, [pendingNewChatRecipient, clearPendingNewChat])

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
  }

  const handleSendMessage = () => {
    if (!currentMessage.trim()) return
    // Add message sending logic here
    setCurrentMessage('')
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

  return (
    <div className={`fixed z-50 transition-all duration-300 ${isOpen ? 'bottom-0 right-6' : 'bottom-5 right-6'}`}>
      {isOpen ? (
        <div className="bg-white rounded-t-2xl shadow-lg w-[500px] flex flex-col h-[600px]">
          {selectedChat ? (
            <div className="flex flex-col h-full">
              <div className="bg-[#1A2A40] p-4 border-b border-[#2B4465] rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedChat(null)}
                      className="text-white hover:text-white hover:bg-[#2B4465] p-2"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={selectedChat.avatar || '/placeholder-avatar.jpg'} />
                      </Avatar>
                      <div>
                        <h2 className="text-white font-medium">{selectedChat.sender}</h2>
                        {selectedChat.department && (
                          <p className="text-gray-400 text-sm">{selectedChat.department}</p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-white hover:text-white hover:bg-[#2B4465]" 
                      onClick={handlePhoneClick}
                    >
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-white hover:text-white hover:bg-[#2B4465]">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {selectedChat.messages?.map((message: ChatMessage) => (
                  <div key={message.id} className={`flex flex-col ${message.isOutgoing ? 'items-end' : 'items-start'}`}>
                    {message.date && (
                      <div className="text-xs text-gray-400 my-2 text-center w-full">
                        {message.date}
                      </div>
                    )}
                    <div className={`max-w-[80%] ${message.isOutgoing ? 'bg-[#1A2A40] text-white rounded-l-lg rounded-tr-lg' : 'bg-gray-100 rounded-r-lg rounded-tl-lg'}`}>
                      {message.image ? (
                        <img src={message.image} alt="Chat attachment" className="rounded-lg max-w-[200px]" />
                      ) : (
                        <p className="p-3 text-sm">{message.text}</p>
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
              <div className="p-4 border-t">
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Type a message..."
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    className="flex-1"
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button 
                    onClick={handleSendMessage}
                    className="bg-[#1A2A40] hover:bg-[#2B4465]"
                  >
                    Send
                  </Button>
                </div>
              </div>
            </div>
          ) : composingType ? (
            <div className="flex flex-col h-full">
              <div className="bg-[#1A2A40] p-4 border-b border-[#2B4465] rounded-t-2xl">
                <div className="flex items-center space-x-4 text-white">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setNewMessageType(null)}
                    className="text-white hover:text-white hover:bg-[#2B4465] p-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <h2 className="text-lg font-medium">
                    New {composingType === 'sms' ? 'SMS' : 'Chat'}
                  </h2>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-gray-600">
                      {composingType === 'sms' ? 'Person or Phone no.' : 'Recipient'}
                    </label>
                    {composingType === 'sms' && (
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                        Add from contacts
                      </Button>
                    )}
                  </div>
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder={composingType === 'sms' ? 'Search name, phone' : 'Search name'}
                      value={recipientValue}
                      onChange={(e) => setNewMessageRecipient(e.target.value)}
                      className="pl-8"
                    />
                  </div>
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
                  className="mt-4 bg-[#1A2A40] hover:bg-[#2B4465]"
                  onClick={handleSendMessage}
                >
                  Send
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="bg-[#1A2A40] p-4 border-b border-[#2B4465] rounded-t-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex space-x-2">
                    <Button 
                      variant={activeTab === 'chat' ? 'secondary' : 'ghost'}
                      size="sm"
                      onClick={() => setActiveTab('chat')}
                      className={`relative ${activeTab === 'chat' ? '' : 'text-white hover:text-white hover:bg-[#2B4465]'}`}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Chat
                      <span className="absolute -top-1 -right-1 bg-gray-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                        6
                      </span>
                    </Button>
                    <Button 
                      variant={activeTab === 'sms' ? 'secondary' : 'ghost'}
                      size="sm"
                      onClick={() => setActiveTab('sms')}
                      className={`relative ${activeTab === 'sms' ? '' : 'text-white hover:text-white hover:bg-[#2B4465]'}`}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      SMS
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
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
                          className="text-white hover:text-white hover:bg-[#2B4465]"
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          New
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-[160px]">
                        <DropdownMenuItem onClick={() => handleNewMessage('chat')} className="flex items-center">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          <span>New Chat</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleNewMessage('sms')} className="flex items-center">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          <span>New SMS</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setIsOpen(false)}
                      className="text-white hover:text-white hover:bg-[#2B4465]"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="relative">
                  <Search className="h-4 w-4 absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 h-8 bg-[#2B4465] border-[#2B4465] text-white placeholder:text-gray-400"
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {filteredMessages.map((message) => (
                  <div
                    key={message.id}
                    className="p-3 border-b hover:bg-gray-50 cursor-pointer flex items-start justify-between"
                    onClick={() => handleChatSelect(message)}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium truncate">{message.sender}</span>
                        {message.isNew && (
                          <span className="bg-blue-100 text-blue-600 text-xs px-1.5 rounded">New</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 truncate">{message.text}</p>
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-2">{message.time}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-2.5 bg-gradient-to-r from-[#1A2A40] to-[#2B4465] hover:from-[#152336] hover:to-[#223652] text-white rounded-full shadow-[0_10px_25px_-5px_rgba(26,42,64,0.4),0_8px_10px_-6px_rgba(26,42,64,0.3)] hover:shadow-[0_15px_30px_-5px_rgba(26,42,64,0.5)] border border-white/10 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
        >
          <div className="relative flex items-center justify-center">
            <MessageSquare className="h-4 w-4 text-sky-300 group-hover:scale-110 transition-transform duration-200" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full ring-2 ring-[#1A2A40]" />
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