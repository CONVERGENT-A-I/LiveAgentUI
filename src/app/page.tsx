'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CallBanner } from '@/components/call-banner'
import { Button } from '@/components/ui/button'
import { Card } from "@/components/ui/card"
import { Video, Calendar, FileText, ArrowRight, Edit, Copy, Users, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from "next/image"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CallBannerProvider } from '@/contexts/CallBannerContext'
import { useCallBanner } from '@/contexts/CallBannerContext'
import { ScheduleMeetingModal } from '@/components/schedule-meeting-modal'

interface Meeting {
  startTime: string
  title: string
  participants: number
  isStarting?: boolean
}

const upcomingMeetings: Meeting[] = [
  { startTime: '12 mins', title: 'Lorem Ipsum Meeting Title', participants: 6, isStarting: true },
  { startTime: '2:30 PM', title: 'Lorem Ipsum Meeting Title', participants: 8 },
  { startTime: '4:00 PM', title: 'Lorem Ipsum Meeting Title', participants: 8 },
  { startTime: '5:00 PM', title: 'Team Sync Meeting', participants: 4 },
  { startTime: 'Tomorrow 10:00 AM', title: 'Client Presentation', participants: 5 },
  { startTime: '12 mins', title: 'Lorem Ipsum Meeting Title', participants: 6 },
  { startTime: '2:30 PM', title: 'Lorem Ipsum Meeting Title', participants: 8 },
  { startTime: '4:00 PM', title: 'Lorem Ipsum Meeting Title', participants: 8 },
  { startTime: '5:00 PM', title: 'Team Sync Meeting', participants: 4 },
  { startTime: 'Tomorrow 10:00 AM', title: 'Client Presentation', participants: 5 }
]

const stats = [
  { label: 'Prequalifications', value: '238', change: '+4.8%', changeType: 'positive' },
  { label: 'New Loans', value: '562', change: '-2.34%', changeType: 'negative' },
  { label: 'Loans in Pipeline', value: '396', change: '+10.1%', changeType: 'positive' },
  { label: 'Loans Closed', value: '2,052', change: '+12.98%', changeType: 'positive' }
]

const tasks = [
  { title: 'Lorem Ipsum Task Title', assignedBy: 'Sharon Williams', status: 'To-do', dueDate: 'Thu, Mar 10' },
  { title: 'Lorem Ipsum Task Title', assignedBy: 'Sharon Williams', status: 'To-do', dueDate: 'Thu, Mar 10' },
  { title: 'Lorem Ipsum Task Title', assignedBy: 'Linda Khoury', status: 'Completed', dueDate: 'Thu, Mar 10' }
]

const callLogs = [
  { name: 'John Doe', via: 'SALES HQ', time: '1m ago', number: '+33 213 123 1231' },
  { name: undefined, via: 'SALES HQ', time: '8m ago', number: '+33 213 123 1231', extension: '14:23' },
  { name: 'Sharon Williams', via: 'SALES HQ', time: '2m ago', number: '+33 213 123 1231', extension: '14:23' }
]

function HomeContent() {
  const router = useRouter()
  const { showCallBanner, phoneNumber, setShowCallBanner } = useCallBanner()
  const [showScheduleMeeting, setShowScheduleMeeting] = useState(false)

  const handleStartMeeting = () => {
    // Navigate to meeting room
    window.location.href = '/meeting'
  }

  const handleDeclineCall = () => {
    setShowCallBanner(false)
  }

  const transactionTypes = ['eMortgage', 'SBA Loan', 'Wealth Management', 'Insurance']

  return (
    <div className="flex-1 max-w-[1540px] mx-auto">
      {/* Schedule Meeting Modal */}
      <ScheduleMeetingModal
        open={showScheduleMeeting}
        onOpenChange={setShowScheduleMeeting}
      />

      {showCallBanner && (
        <CallBanner
          phoneNumber={phoneNumber || "+1 123 123 1234"}
          callType="Outgoing Voice Call"
          onEnd={handleDeclineCall}
          onClose={() => setShowCallBanner(false)}
        />
      )}

      <div className="p-4 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-semibold text-[#2B4465] mb-4 sm:mb-6">Welcome, Chaya!</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Button
            className="flex items-center justify-between p-4 sm:p-6 bg-[#2B4465] text-white rounded-lg hover:bg-[#1a2a3f]"
            onClick={handleStartMeeting}
          >
            <div className="flex items-center">
              <svg className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span className="text-base sm:text-lg font-medium">Start a Meeting</span>
            </div>
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>

          <Button
            className="flex items-center justify-between p-4 sm:p-6 bg-white text-[#2B4465] rounded-lg hover:bg-gray-50"
            variant="ghost"
            onClick={() => setShowScheduleMeeting(true)}
          >
            <div className="flex items-center">
              <Calendar className="h-6 w-6 mr-3" />
              <span className="text-lg font-medium">Schedule a Meeting</span>
            </div>
            <ArrowRight className="h-5 w-5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                className="flex items-center justify-between p-4 sm:p-6 w-full bg-white text-[#2B4465] rounded-lg hover:bg-gray-50"
                variant="ghost"
              >
                <div className="flex items-center">
                  <FileText className="h-6 w-6 mr-3" />
                  <span className="text-lg font-medium">Add New Transaction</span>
                </div>
                <ArrowRight className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[300px]">
              <div className="p-2">
                <div className="text-sm text-gray-500 px-2 py-1.5">Choose a Transaction Type</div>
                {transactionTypes.map((type) => (
                  <DropdownMenuItem key={type} className="p-2">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <FileText className="h-4 w-4 mr-2" />
                        <span>{type}</span>
                      </div>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="mb-6 sm:mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg sm:text-xl font-semibold text-[#2B4465]">Upcoming Meetings</h2>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="icon"
                className="hidden sm:flex"
                onClick={() => {
                  const container = document.getElementById('meetings-scroll')
                  if (container) {
                    container.scrollBy({ left: -360, behavior: 'smooth' })
                  }
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                className="hidden sm:flex"
                onClick={() => {
                  const container = document.getElementById('meetings-scroll')
                  if (container) {
                    container.scrollBy({ left: 360, behavior: 'smooth' })
                  }
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div 
            id="meetings-scroll"
            className="flex overflow-x-auto gap-3 sm:gap-4 pb-4 -mx-4 sm:mx-0 px-4 sm:px-0 scroll-smooth hide-scrollbar"
          >
            {upcomingMeetings.map((meeting, index) => {
              const isStarting = meeting.isStarting
              let topLabel = 'Today'
              let bottomLabel = meeting.startTime
              let isAlert = false

              if (isStarting) {
                topLabel = 'Starting in'
                bottomLabel = meeting.startTime
                isAlert = true
              } else if (meeting.startTime.toLowerCase().startsWith('tomorrow')) {
                topLabel = 'Tomorrow'
                bottomLabel = meeting.startTime.substring(8).trim()
              } else if (meeting.startTime.toLowerCase().startsWith('today')) {
                topLabel = 'Today'
                bottomLabel = meeting.startTime.substring(5).trim()
              }

              return (
                <div 
                  key={index} 
                  className={`bg-white p-4 sm:p-5 rounded-xl flex-none w-[320px] sm:w-[350px] shadow-sm border flex flex-col justify-between transition-all hover:shadow-md ${
                    isStarting ? 'border-red-200 ring-1 ring-red-100' : 'border-gray-100'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500 font-normal leading-tight">
                        {topLabel}
                      </span>
                      <span className={`text-xs sm:text-sm font-semibold leading-tight mt-0.5 ${
                        isAlert ? 'text-red-500' : 'text-gray-800'
                      }`}>
                        {bottomLabel}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1 sm:space-x-1.5">
                      {isStarting && (
                        <Button 
                          size="sm" 
                          className="bg-red-500 hover:bg-red-600 text-white text-xs sm:text-sm h-8 px-3 rounded-md font-medium shadow-sm transition-all"
                          onClick={() => router.push('/meeting/join')}
                        >
                          Connect
                        </Button>
                      )}
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="h-8 w-8 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md"
                        title="Copy link"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="h-8 w-8 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md"
                        title="Edit meeting"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#2B4465] mb-2 line-clamp-1">
                      {meeting.title}
                    </h3>
                    <div className="flex items-center text-xs text-gray-500">
                      <Users className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
                      <span>{meeting.participants} Participants</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mb-6 sm:mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg sm:text-xl font-semibold text-[#2B4465]">Stats</h2>
            <select 
              className="text-sm border rounded-md px-2 py-1 sm:px-3 sm:py-1.5 text-[#2B4465] bg-white"
              defaultValue="90"
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="60">Last 60 Days</option>
              <option value="90">Last 90 Days</option>
              <option value="365">Last Year</option>
            </select>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-3 sm:p-4 rounded-lg">
                <div className="text-xl sm:text-3xl font-bold mb-1 sm:mb-2">{stat.value}</div>
                <div className="text-xs sm:text-sm text-gray-500">{stat.label}</div>
                <div className={`text-xs sm:text-sm ${
                  stat.changeType === 'positive' ? 'text-green-500' : 'text-red-500'
                }`}>
                  {stat.changeType === 'positive' ? '↑' : '↓'} {stat.change}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-[#2B4465]">My Tasks</h2>
              <Button 
                variant="ghost" 
                className="text-[#2B4465]"
                onClick={() => router.push('/tasks')}
              >
                View All
              </Button>
            </div>
            <div className="bg-white rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Task</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned By</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {tasks.map((task, index) => (
                    <tr key={index}>
                      <td className="px-4 py-3">{task.title}</td>
                      <td className="px-4 py-3">{task.assignedBy}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          task.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {task.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500">{task.dueDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-[#2B4465]">Recent Call Logs</h2>
              <Button 
                variant="ghost" 
                className="text-[#2B4465]"
                onClick={() => router.push('/deskphone')}
              >
                View All
              </Button>
            </div>
            <div className="space-y-4">
              {callLogs.map((log, index) => (
                <div key={index} className="bg-white p-4 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5 text-gray-500" />
                    </div>
                    <div>
                      <div className="font-medium">{log.name || log.number}</div>
                      <div className="text-sm text-gray-500">
                        VIA {log.via} {log.extension && <span className="text-blue-500">{log.extension}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">{log.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <CallBannerProvider>
      <HomeContent />
    </CallBannerProvider>
  )
}
