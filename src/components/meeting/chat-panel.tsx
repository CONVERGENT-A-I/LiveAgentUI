'use client'

import { useState } from 'react'
import { X, Send, Paperclip, Smile, MoreVertical, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Image from 'next/image'

interface ChatPanelProps {
  onClose: () => void
}

interface Message {
  id: string
  sender: string
  senderAvatar?: string
  message: string
  timestamp: string
  type: 'message' | 'file' | 'system'
  isOwn?: boolean
}

interface Participant {
  id: string
  name: string
  avatar?: string
  status: 'host' | 'moderator' | 'sales' | 'external'
  unreadMessages?: number
}

// Mock messages data
const mockMessages: Message[] = [
  {
    id: '1',
    sender: 'John Doe',
    senderAvatar: 'https://i.pravatar.cc/150?img=11',
    message: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    timestamp: '10:30 AM',
    type: 'message',
    isOwn: false
  },
  {
    id: '2',
    sender: 'Sara Wilson',
    senderAvatar: 'https://i.pravatar.cc/150?img=9',
    message: 'It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with...',
    timestamp: '10:32 AM',
    type: 'message',
    isOwn: false
  },
  {
    id: '3',
    sender: 'You',
    message: 'That sounds great!',
    timestamp: '10:35 AM',
    type: 'message',
    isOwn: true
  }
]

// Mock participants data
const mockParticipants: Participant[] = [
  { id: '1', name: 'Adam Loos', avatar: 'https://i.pravatar.cc/150?img=11', status: 'sales', unreadMessages: 3 },
  { id: '2', name: 'Amy Thompson', avatar: 'https://i.pravatar.cc/150?img=5', status: 'moderator' },
  { id: '3', name: 'Sara Wilson', avatar: 'https://i.pravatar.cc/150?img=9', status: 'sales', unreadMessages: 12 },
  { id: '4', name: 'David Lee', avatar: 'https://i.pravatar.cc/150?img=12', status: 'sales' },
  { id: '5', name: 'John Doe', avatar: 'https://i.pravatar.cc/150?img=13', status: 'external', unreadMessages: 1 }
]

export function ChatPanel({ onClose }: ChatPanelProps) {
  const [activeTab, setActiveTab] = useState<'everyone' | 'participants'>('everyone')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null)
  const [privateMessages, setPrivateMessages] = useState<Record<string, Message[]>>({})

  const handleSendMessage = () => {
    if (!message.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'You',
      message: message,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      type: 'message',
      isOwn: true
    }

    if (selectedParticipant) {
      // Private message
      setPrivateMessages(prev => ({
        ...prev,
        [selectedParticipant.id]: [...(prev[selectedParticipant.id] || []), newMessage]
      }))
    } else {
      // Group message
      setMessages([...messages, newMessage])
    }
    
    setMessage('')
    
    // Reset textarea height
    setTimeout(() => {
      const textarea = document.querySelector('textarea')
      if (textarea) {
        textarea.style.height = 'auto'
      }
    }, 0)
  }

  const handleParticipantClick = (participant: Participant) => {
    setSelectedParticipant(participant)
  }

  const handleBackToEveryone = () => {
    setSelectedParticipant(null)
    setActiveTab('participants') // Go back to participants tab
  }

  const currentMessages = selectedParticipant 
    ? (privateMessages[selectedParticipant.id] || [])
    : messages

  return (
    <div className="flex flex-col h-full bg-[#0F1419]">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          {selectedParticipant && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleBackToEveryone}
              className="text-gray-400 hover:text-white hover:bg-gray-800 -ml-2"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
          )}
          <div>
            <h2 className="text-lg font-semibold text-white">
              {selectedParticipant ? selectedParticipant.name : 'Chat'}
            </h2>
            {selectedParticipant && (
              <p className="text-xs text-gray-400">Private conversation</p>
            )}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-gray-400 hover:text-white hover:bg-gray-800"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Tabs */}
      {!selectedParticipant && (
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6">
            <TabsList className="bg-transparent w-full justify-center gap-0 p-0 h-auto border-b border-gray-800">
              <TabsTrigger 
                value="everyone" 
                className="flex-1 bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-blue-500 rounded-none px-0 py-3 text-gray-400 data-[state=active]:text-blue-500 text-sm"
              >
                Everyone
              </TabsTrigger>
              <TabsTrigger 
                value="participants"
                className="flex-1 bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-blue-500 rounded-none px-0 py-3 text-gray-400 data-[state=active]:text-blue-500 text-sm"
              >
                Participants
              </TabsTrigger>
            </TabsList>
          </div>

        {/* Everyone Tab */}
        <TabsContent value="everyone" className="flex-1 flex flex-col mt-0 overflow-hidden data-[state=inactive]:hidden">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {currentMessages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 ${msg.isOwn ? 'flex-row-reverse' : ''}`}>
                {!msg.isOwn && msg.senderAvatar && (
                  <Image
                    src={msg.senderAvatar}
                    alt={msg.sender}
                    width={28}
                    height={28}
                    className="rounded-full flex-shrink-0 mt-1 object-cover w-7 h-7"
                  />
                )}
                <div className={`flex flex-col ${msg.isOwn ? 'items-end' : 'items-start'} flex-1 min-w-0`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-medium ${msg.isOwn ? 'text-blue-400' : 'text-white'}`}>
                      {msg.sender}
                    </span>
                    <span className="text-xs text-gray-500">{msg.timestamp}</span>
                  </div>
                  <div className={`rounded-lg px-3 py-2 max-w-[85%] break-words ${
                    msg.isOwn 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-800 text-gray-200'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="px-6 py-4 border-t border-gray-800">
            <div className="flex items-start bg-gray-800 rounded-lg border border-gray-700 focus-within:border-blue-500 transition-colors min-h-[44px] p-2 gap-2">
              {/* Left side icons */}
              <div className="flex items-center gap-1 flex-shrink-0 pt-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-gray-400 hover:text-white hover:bg-gray-700"
                >
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-gray-400 hover:text-white hover:bg-gray-700"
                >
                  <Smile className="w-4 h-4" />
                </Button>
              </div>

              {/* Textarea */}
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSendMessage()
                  }
                }}
                placeholder="Type a message..."
                rows={1}
                className="flex-1 bg-transparent text-white placeholder:text-gray-500 text-sm resize-none border-0 outline-none focus:ring-0 max-h-[100px] overflow-y-auto py-1.5 px-2"
                style={{
                  lineHeight: '1.5',
                  scrollbarWidth: 'thin',
                  scrollbarColor: '#4B5563 transparent'
                }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement
                  target.style.height = 'auto'
                  target.style.height = Math.min(target.scrollHeight, 100) + 'px'
                }}
              />

              {/* Send button */}
              <Button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                className="h-8 w-8 bg-blue-600 hover:bg-blue-700 rounded-md p-0 flex-shrink-0 mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Participants Tab */}
        <TabsContent value="participants" className="mt-0 overflow-y-auto flex-1 data-[state=inactive]:hidden">
          <div className="px-6 py-4 space-y-2">
            {mockParticipants.map((participant) => (
              <div
                key={participant.id}
                onClick={() => handleParticipantClick(participant)}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800/50 cursor-pointer group transition-colors"
              >
                <div className="relative flex-shrink-0">
                  <Image
                    src={participant.avatar || 'https://i.pravatar.cc/150'}
                    alt={participant.name}
                    width={36}
                    height={36}
                    className="rounded-full object-cover w-9 h-9"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0F1419]"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-white truncate text-sm">{participant.name}</div>
                  {participant.status && (
                    <div className="text-xs mt-0.5">
                      <span className={`${
                        participant.status === 'host'
                          ? 'text-purple-400'
                          : participant.status === 'moderator'
                          ? 'text-blue-400'
                          : participant.status === 'sales'
                          ? 'text-green-400'
                          : 'text-orange-400'
                      }`}>
                        {participant.status.charAt(0).toUpperCase() + participant.status.slice(1)}
                      </span>
                    </div>
                  )}
                </div>
                {participant.unreadMessages && participant.unreadMessages > 0 && (
                  <div className="flex-shrink-0 bg-blue-600 text-white text-xs font-semibold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5">
                    {participant.unreadMessages > 9 ? '9+' : participant.unreadMessages}
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
      )}

      {/* Private Chat View */}
      {selectedParticipant && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {currentMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
                  <Image
                    src={selectedParticipant.avatar || 'https://i.pravatar.cc/150'}
                    alt={selectedParticipant.name}
                    width={64}
                    height={64}
                    className="rounded-full object-cover"
                  />
                </div>
                <p className="text-gray-400 text-sm">Start a conversation with {selectedParticipant.name}</p>
              </div>
            ) : (
              currentMessages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.isOwn ? 'flex-row-reverse' : ''}`}>
                  {!msg.isOwn && selectedParticipant.avatar && (
                    <Image
                      src={selectedParticipant.avatar}
                      alt={selectedParticipant.name}
                      width={28}
                      height={28}
                      className="rounded-full flex-shrink-0 mt-1 object-cover w-7 h-7"
                    />
                  )}
                  <div className={`flex flex-col ${msg.isOwn ? 'items-end' : 'items-start'} flex-1 min-w-0`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-medium ${msg.isOwn ? 'text-blue-400' : 'text-white'}`}>
                        {msg.sender}
                      </span>
                      <span className="text-xs text-gray-500">{msg.timestamp}</span>
                    </div>
                    <div className={`rounded-lg px-3 py-2 max-w-[85%] break-words ${
                      msg.isOwn 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-800 text-gray-200'
                    }`}>
                      <p className="text-sm leading-relaxed">{msg.message}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Input Area for Private Chat */}
          <div className="px-6 py-4 border-t border-gray-800">
            <div className="flex items-start bg-gray-800 rounded-lg border border-gray-700 focus-within:border-blue-500 transition-colors min-h-[44px] p-2 gap-2">
              {/* Left side icons */}
              <div className="flex items-center gap-1 flex-shrink-0 pt-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-gray-400 hover:text-white hover:bg-gray-700"
                >
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-gray-400 hover:text-white hover:bg-gray-700"
                >
                  <Smile className="w-4 h-4" />
                </Button>
              </div>

              {/* Textarea */}
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSendMessage()
                  }
                }}
                placeholder={`Message ${selectedParticipant.name}...`}
                rows={1}
                className="flex-1 bg-transparent text-white placeholder:text-gray-500 text-sm resize-none border-0 outline-none focus:ring-0 max-h-[100px] overflow-y-auto py-1.5 px-2"
                style={{
                  lineHeight: '1.5',
                  scrollbarWidth: 'thin',
                  scrollbarColor: '#4B5563 transparent'
                }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement
                  target.style.height = 'auto'
                  target.style.height = Math.min(target.scrollHeight, 100) + 'px'
                }}
              />

              {/* Send button */}
              <Button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                className="h-8 w-8 bg-blue-600 hover:bg-blue-700 rounded-md p-0 flex-shrink-0 mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
