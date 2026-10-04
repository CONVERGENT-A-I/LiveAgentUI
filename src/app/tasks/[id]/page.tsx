'use client'

import { use, useState } from 'react'
import { ArrowLeft, Calendar, FileText, MoreHorizontal, Upload, Check, X, MessageSquare, Paperclip, Phone, Video, Send } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FaGoogleDrive, FaDropbox, FaMicrosoft, FaEvernote } from 'react-icons/fa'
import { TaskTabs } from '../components/TaskTabs'
import { ProvidersTab } from '../components/ProvidersTab'

interface RequiredDocument {
  name: string
  description: string
  status: 'completed' | 'pending' | 'missing'
  filename?: string
  filesize?: string
  uploadDate?: string
}

const requiredDocuments: RequiredDocument[] = [
  {
    name: 'Two Years W2',
    description: 'Lorem ipsum dolor imit lorem ipsum dolor imit',
    status: 'completed',
    filename: 'Filename.pdf',
    filesize: '128.89kb',
    uploadDate: 'Mar 22, 2022 11:21 AM'
  },
  {
    name: 'Most Recent Paystub',
    description: 'Lorem ipsum dolor imit lorem ipsum dolor imit',
    status: 'pending'
  },
  {
    name: 'Bank Statement (Last 2 months)',
    description: 'Lorem ipsum dolor imit lorem ipsum dolor imit',
    status: 'completed',
    filename: 'Filename.pdf',
    filesize: '128.89kb',
    uploadDate: 'Mar 22, 2022 11:21 AM'
  },
  {
    name: 'Photo of drivers license',
    description: 'Lorem ipsum dolor imit lorem ipsum dolor imit',
    status: 'completed',
    filename: 'Filename.pdf',
    filesize: '128.89kb',
    uploadDate: 'Mar 22, 2022 11:21 AM'
  },
  {
    name: 'Tax Returns (Last 2 years)',
    description: 'Lorem ipsum dolor imit lorem ipsum dolor imit',
    status: 'missing'
  }
]

interface ActivityEntry {
  id: string
  type: 'chat' | 'voice' | 'video'
  user: {
    name: string
    role: string
    avatar: string
  }
  content?: string
  timestamp: string
  participants?: {
    name: string
    avatar: string
  }[]
  duration?: string
}

const activities: ActivityEntry[] = [
  {
    id: '1',
    type: 'chat',
    user: {
      name: 'Linda Khoury',
      role: 'Borrower',
      avatar: 'https://picsum.photos/id/1027/40/40'
    },
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut',
    timestamp: '1:31 PM'
  },
  {
    id: '2',
    type: 'chat',
    user: {
      name: 'Chaya Poltrik',
      role: 'Closing Agent',
      avatar: 'https://picsum.photos/id/1028/40/40'
    },
    content: 'quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea',
    timestamp: '1:32 PM'
  },
  {
    id: '3',
    type: 'voice',
    user: {
      name: 'Linda Khoury',
      role: 'Borrower',
      avatar: 'https://picsum.photos/id/1027/40/40'
    },
    participants: [
      { name: 'Linda Khoury', avatar: 'https://picsum.photos/id/1027/40/40' },
      { name: 'Chaya Poltrik', avatar: 'https://picsum.photos/id/1028/40/40' }
    ],
    duration: '12:10',
    timestamp: '10:05 PM'
  },
  {
    id: '4',
    type: 'video',
    user: {
      name: 'Chaya Poltrik',
      role: 'Closing Agent',
      avatar: 'https://picsum.photos/id/1028/40/40'
    },
    participants: [
      { name: 'Linda Khoury', avatar: 'https://picsum.photos/id/1027/40/40' },
      { name: 'Chaya Poltrik', avatar: 'https://picsum.photos/id/1028/40/40' },
      { name: 'Berry Halmark', avatar: 'https://picsum.photos/id/1029/40/40' }
    ],
    duration: '32:22',
    timestamp: '10:05 PM'
  }
]

interface Provider {
  type: 'borrower' | 'lender' | 'settlement' | 'notary' | 'other'
  role?: string
  name: string
  email: string
  phone: string
  extension?: string
  company?: string
}

const providers = {
  borrowers: [
    {
      type: 'borrower',
      name: 'Linda Khoury',
      email: 'linda234@gmail.com',
      phone: 'US +1 • 123123234'
    },
    {
      type: 'borrower',
      name: 'Nick Biderevich',
      email: 'nick523@gmail.com',
      phone: 'US +1 • 123123234'
    }
  ],
  lenders: [
    {
      type: 'lender',
      role: 'Lender',
      name: 'Mike Males',
      email: 'mike@gmail.com',
      phone: 'US +1 • 123123234'
    },
    {
      type: 'lender',
      role: 'Lender Underwriter',
      name: 'Chris Wills',
      email: 'chris@gmail.com',
      phone: 'US +1 • 123123234',
      extension: '29'
    }
  ],
  settlement: [
    {
      type: 'settlement',
      role: 'Title Company',
      company: 'ABC Company',
      name: 'John Pike',
      email: 'mike@gmail.com',
      phone: 'US +1 • 123123234'
    }
  ],
  notary: [
    {
      type: 'notary',
      name: 'Notary Title',
      jurisdiction: 'New York',
      licenseNumber: '12737212712712',
      expirationDate: '2/12/2022',
      seal: 'Lorem ipsum dolor imit',
      email: 'andrew@gmail.com',
      phone: 'US +1 • 123123234'
    }
  ],
  other: [
    {
      type: 'other',
      role: 'Realtor',
      name: 'Anthony K',
      email: 'anthony@gmail.com',
      phone: 'US +1 • 123123234'
    },
    {
      type: 'other',
      role: 'Seller',
      name: 'Peter Biderevich',
      email: 'peter@gmail.com',
      phone: 'US +1 • 123123234'
    },
    {
      type: 'other',
      role: 'Witness 1',
      name: 'Jeffery Nick',
      email: 'jeff@gmail.com',
      phone: 'US +1 • 123123234'
    }
  ]
}

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default function TaskDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const [activeTab, setActiveTab] = useState<'activity' | 'providers' | 'documents'>('providers')
  const [message, setMessage] = useState('')
  const [activitiesList, setActivitiesList] = useState<ActivityEntry[]>(activities)

  const handleSendMessage = () => {
    if (!message.trim()) return

    const newMessage: ActivityEntry = {
      id: (activitiesList.length + 1).toString(),
      type: 'chat',
      user: {
        name: 'Chaya Poltrik',
        role: 'Closing Agent',
        avatar: 'https://picsum.photos/id/1028/40/40'
      },
      content: message,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    }

    setActivitiesList([...activitiesList, newMessage])
    setMessage('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex-1 min-h-screen bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50">
      {/* Header with Breadcrumb */}
      <div className="border-b border-[#E2E7F0] bg-white/80 backdrop-blur-sm">
        <div className="px-6 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/tasks" className="text-gray-500 hover:text-[#001A5B] transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="flex items-center text-sm text-gray-500">
              <Link href="/tasks" className="hover:text-[#001A5B] transition-colors">eMortgage Workflows</Link>
              <span className="mx-2">/</span>
              <span>Workflow Detail</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="flex justify-between items-start mb-8">
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-semibold mb-4">328 Belarus St. NY, NY 34812</h1>
              <div className="grid grid-cols-4 gap-8">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Applicant</div>
                  <div className="flex items-center space-x-1">
                    <span className="text-sm">Linda Khoury</span>
                    <span className="text-sm text-gray-500">, +1</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Assignee</div>
                  <div className="flex items-center space-x-2">
                    <Image
                      src="https://picsum.photos/id/1015/32/32"
                      alt="Berry Halmark"
                      width={24}
                      height={24}
                      className="rounded-full"
                    />
                    <span className="text-sm">Berry Halmark</span>
                    <FileText className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">ULAD</div>
                  <div className="text-sm">273912798371</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Loan Number</div>
                  <div className="text-sm">21537927</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-8">
              <div>
                <div className="text-sm text-gray-500 mb-1">Task Type</div>
                <div className="text-sm">eMortgage Closing</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Application Initiated</div>
                <div className="text-sm">Apr 1, 2022</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Forecasting Closing</div>
                <div className="text-sm">Jun 1, 2022</div>
              </div>
              <div className="flex items-end">
                <Button variant="ghost" size="sm" className="text-gray-500">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button 
              variant="outline"
              className="border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all"
            >
              Edit in LOS
            </Button>
            <Button 
              variant="outline"
              className="border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all"
            >
              Reload from LOS
            </Button>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm text-gray-500">Application Progress</div>
              <div className="flex items-center space-x-2">
                <div className="text-2xl font-semibold text-gray-900">32%</div>
                <div className="text-sm text-green-600">Submitted to Underwriting</div>
              </div>
              <div className="text-xs text-gray-500">Apr 15, 2022</div>
            </div>
            <Button 
              variant="outline"
              className="border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all"
            >
              All Statuses
            </Button>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#001A5B] to-[#000d2e] rounded-full transition-all duration-500"
              style={{ width: '32%' }}
            />
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-6xl ">
          <TaskTabs 
            activeTab={activeTab}
            onTabChange={setActiveTab}
            providersCount={8} // Dynamisch aus den Providern berechnen
            documentsCount={{ completed: 3, total: 5 }}
          />

          {/* Tab Content */}
          {activeTab === 'activity' && (
            <div className="flex flex-col h-[calc(100vh-300px)]">
              <div className="flex-1 overflow-y-auto space-y-6 pr-4">
                {activitiesList.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    {activity.type === 'chat' ? (
                      <>
                        <Image
                          src={activity.user.avatar}
                          alt={activity.user.name}
                          width={40}
                          height={40}
                          className="rounded-full"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="font-medium text-gray-900">{activity.user.name}</span>
                              <span className="text-sm text-gray-500 ml-2">{activity.user.role}</span>
                            </div>
                            <div className="text-sm text-gray-500">{activity.timestamp}</div>
                          </div>
                          <p className="text-gray-700 mt-1">{activity.content}</p>
                        </div>
                      </>
                    ) : (
                      <div className="flex-1 bg-white border border-[#E2E7F0] rounded-lg p-4 shadow-sm">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="flex -space-x-3">
                              {activity.participants?.slice(0, 4).map((participant, index) => (
                                <div key={index} className="relative">
                                  <Image
                                    src={participant.avatar}
                                    alt={participant.name}
                                    width={40}
                                    height={40}
                                    className="rounded-full border-3 border-white shadow-sm"
                                  />
                                </div>
                              ))}
                              {activity.participants && activity.participants.length > 4 && (
                                <div className="w-10 h-10 rounded-full border-3 border-white bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600 shadow-sm">
                                  +{activity.participants.length - 4}
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                {activity.type === 'voice' ? (
                                  <Phone className="h-4 w-4 text-gray-400" />
                                ) : (
                                  <Video className="h-4 w-4 text-gray-400" />
                                )}
                                <span className="font-medium text-gray-900">
                                  {activity.type === 'voice' ? 'Voice Call Ended' : 'Video Meeting Ended'}
                                </span>
                              </div>
                              <div className="text-sm text-gray-500 mt-0.5">Duration: {activity.duration}</div>
                            </div>
                          </div>
                          <div className="text-sm text-gray-500">{activity.timestamp}</div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="mt-4 border-t border-[#E2E7F0] pt-4">
                <div className="flex items-start space-x-3">
                  <Image
                    src="https://picsum.photos/id/1028/40/40"
                    alt="Current user"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div className="flex-1">
                    <textarea
                      placeholder="Write a message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full p-3 border border-[#E2E7F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001A5B]/30 resize-none"
                      rows={1}
                    />
                    <div className="flex justify-between items-center mt-2">
                      <div className="flex space-x-2">
                        <button className="text-gray-400 hover:text-[#001A5B] transition-colors">
                          <Paperclip className="h-5 w-5" />
                        </button>
                        <button className="text-gray-400 hover:text-[#001A5B] transition-colors">
                          <MessageSquare className="h-5 w-5" />
                        </button>
                      </div>
                      <Button 
                        size="sm"
                        onClick={handleSendMessage}
                        disabled={!message.trim()}
                        className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-md transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'providers' && (
            <ProvidersTab />
          )}

          {activeTab === 'documents' && (
            <div>
              {/* Required Documents Progress */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium text-gray-900">Required Documents</h3>
                  <div className="text-sm text-gray-500">
                    Documents Provided (3 of 5)
                  </div>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#001A5B] to-[#000d2e] rounded-full transition-all duration-500"
                    style={{ width: '60%' }}
                  />
                </div>
              </div>

              {/* Document List */}
              <div className="space-y-4">
                {requiredDocuments.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white border border-[#E2E7F0] rounded-lg shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center
                        ${doc.status === 'completed' ? 'bg-green-500' :
                          doc.status === 'pending' ? 'bg-yellow-500' : 'bg-gray-300'}`}
                      >
                        {doc.status === 'completed' ? (
                          <Check className="h-3 w-3 text-white" />
                        ) : doc.status === 'pending' ? (
                          <div className="h-2 w-2 bg-white rounded-full" />
                        ) : (
                          <X className="h-3 w-3 text-white" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{doc.name}</div>
                        <div className="text-sm text-gray-500">{doc.description}</div>
                      </div>
                    </div>
                    {doc.filename ? (
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="outline" 
                          className="text-sm border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all"
                        >
                          {doc.filename}
                          <span className="text-xs text-gray-500 ml-2">
                            {doc.filesize} | {doc.uploadDate}
                          </span>
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="hover:text-[#001A5B] hover:bg-[#001A5B]/5"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-[#E2E7F0] rounded-lg px-4 py-2 text-sm text-gray-500 hover:border-[#001A5B]/30 transition-colors">
                        Click to upload or drag and drop
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Add Another Document Button */}
              <button className="mt-4 text-[#001A5B] text-sm font-medium hover:text-[#000d2e] transition-colors">
                + Add Another Required Document
              </button>

              {/* Other Documents Section */}
              <div className="mt-8">
                <h3 className="font-medium text-gray-900 mb-4">Other Documents(3)</h3>
                <div className="border-2 border-dashed border-[#E2E7F0] rounded-lg p-8 hover:border-[#001A5B]/30 transition-colors bg-white">
                  <div className="text-center">
                    <div className="flex justify-center mb-2">
                      <Upload className="h-6 w-6 text-gray-400" />
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      Click to upload file or drag and drop
                    </div>
                    <div className="text-xs text-gray-500 mb-4">
                      Formats accepted: pdf, doc, docx
                    </div>
                    <div className="flex justify-center space-x-4">
                      <FaGoogleDrive size={20} className="text-gray-400 hover:text-[#001A5B] transition-colors cursor-pointer" />
                      <FaDropbox size={20} className="text-gray-400 hover:text-[#001A5B] transition-colors cursor-pointer" />
                      <FaMicrosoft size={20} className="text-gray-400 hover:text-[#001A5B] transition-colors cursor-pointer" />
                      <FaEvernote size={20} className="text-gray-400 hover:text-[#001A5B] transition-colors cursor-pointer" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
} 