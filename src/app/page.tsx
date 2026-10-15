'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CallBanner } from '@/components/call-banner'
import { Button } from '@/components/ui/button'
import { Card } from "@/components/ui/card"
import { Video, Calendar, FileText, ArrowRight, Edit, Copy, Users, ChevronLeft, ChevronRight } from 'lucide-react'
import { format } from 'date-fns'
import Image from 'next/image'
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
  id: string
  startTime: string
  title: string
  participants: number
  isStarting?: boolean
  date?: string // ISO string instead of Date object for SSR
  hour?: number
  minute?: number
}

const initialMeetings: Meeting[] = [
  { 
    id: '1', 
    startTime: '12 mins', 
    title: 'Lorem Ipsum Meeting Title', 
    participants: 6, 
    isStarting: true,
    // Will be set on client side to avoid hydration mismatch
    date: '' // Empty initially
  },
  { 
    id: '2', 
    startTime: '2:30 PM', 
    title: 'Lorem Ipsum Meeting Title', 
    participants: 8,
    hour: 14,
    minute: 30
  },
  { 
    id: '3', 
    startTime: '4:00 PM', 
    title: 'Lorem Ipsum Meeting Title', 
    participants: 8,
    hour: 16,
    minute: 0
  },
  { 
    id: '4', 
    startTime: '5:00 PM', 
    title: 'Team Sync Meeting', 
    participants: 4,
    hour: 17,
    minute: 0
  },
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
  const [upcomingMeetings, setUpcomingMeetings] = useState<Meeting[]>(initialMeetings)

  // Set meeting date on client side only to avoid hydration mismatch
  useEffect(() => {
    setUpcomingMeetings(meetings => 
      meetings.map(meeting => 
        meeting.id === '1' && !meeting.date
          ? { ...meeting, date: new Date(Date.now() + 12 * 60 * 1000).toISOString() }
          : meeting
      )
    )
  }, [])

  // Function to sort meetings - minutes first, then by time
  const sortMeetings = (meetings: Meeting[]) => {
    return [...meetings].sort((a, b) => {
      // If one is starting (in minutes), it comes first
      if (a.isStarting && !b.isStarting) return -1
      if (!a.isStarting && b.isStarting) return 1
      
      // Both are regular time slots, sort by hour
      const aHour = a.hour || 0
      const bHour = b.hour || 0
      if (aHour !== bHour) return aHour - bHour
      
      // If same hour, sort by minute
      const aMin = a.minute || 0
      const bMin = b.minute || 0
      return aMin - bMin
    })
  }

  // Handle adding new meeting from schedule modal
  const handleScheduleMeeting = (meetingData: {
    title: string
    date: Date
    startTime: string
    endTime: string
    participants: any[]
  }) => {
    // Parse the time
    const [time, period] = meetingData.startTime.split(' ')
    const [hours, minutes] = time.split(':').map(Number)
    
    const newMeeting: Meeting = {
      id: `meeting-${upcomingMeetings.length + 1}`, // Use counter instead of Date.now()
      title: meetingData.title,
      startTime: meetingData.startTime,
      participants: meetingData.participants.length,
      date: meetingData.date.toISOString(),
      hour: period === 'PM' && hours !== 12 ? hours + 12 : period === 'AM' && hours === 12 ? 0 : hours,
      minute: minutes,
      isStarting: false
    }

    setUpcomingMeetings(prevMeetings => sortMeetings([...prevMeetings, newMeeting]))
  }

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
        onSchedule={handleScheduleMeeting}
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
        <h1 className="text-xl sm:text-2xl font-semibold text-[#001A5B] mb-4 sm:mb-6">Welcome, Chaya!</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Button
            className="group flex items-center justify-between p-4 sm:p-6 bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white rounded-xl hover:shadow-xl transition-all duration-200 hover:scale-[1.02]"
            onClick={handleStartMeeting}
          >
            <div className="flex items-center">
              <svg className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span className="text-base sm:text-lg font-medium">Start a Meeting</span>
            </div>
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            className="group flex items-center justify-between p-4 sm:p-6 bg-white text-[#001A5B] rounded-xl hover:shadow-lg transition-all duration-200 border-2 border-[#001A5B]/20 hover:border-[#001A5B]/40 shadow-sm"
            variant="ghost"
            onClick={() => setShowScheduleMeeting(true)}
          >
            <div className="flex items-center">
              <Calendar className="h-6 w-6 mr-3 text-[#001A5B]" />
              <span className="text-lg font-medium">Schedule a Meeting</span>
            </div>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                className="group flex items-center justify-between p-4 sm:p-6 w-full bg-white text-[#001A5B] rounded-xl hover:shadow-lg transition-all duration-200 border-2 border-[#001A5B]/20 hover:border-[#001A5B]/40 shadow-sm"
                variant="ghost"
              >
                <div className="flex items-center">
                  <FileText className="h-6 w-6 mr-3 text-[#001A5B]" />
                  <span className="text-lg font-medium">Add New Transaction</span>
                </div>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[300px] border-[#E2E7F0] shadow-lg">
              <div className="p-2">
                <div className="text-sm font-medium text-[#001A5B] px-2 py-2 border-b border-gray-100">Choose a Transaction Type</div>
                {transactionTypes.map((type) => (
                  <DropdownMenuItem key={type} className="p-3 rounded-lg hover:bg-[#001A5B]/5 cursor-pointer transition-colors">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <FileText className="h-4 w-4 mr-3 text-[#001A5B]" />
                        <span className="font-medium text-gray-700">{type}</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400" />
                    </div>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="mb-6 sm:mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg sm:text-xl font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
              Upcoming Meetings
            </h2>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="icon"
                className="hidden sm:flex border-[#E2E7F0] hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
                onClick={() => {
                  const container = document.getElementById('meetings-scroll')
                  if (container) {
                    container.scrollBy({ left: -360, behavior: 'smooth' })
                  }
                }}
              >
                <ChevronLeft className="h-4 w-4 text-[#001A5B]" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                className="hidden sm:flex border-[#E2E7F0] hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
                onClick={() => {
                  const container = document.getElementById('meetings-scroll')
                  if (container) {
                    container.scrollBy({ left: 360, behavior: 'smooth' })
                  }
                }}
              >
                <ChevronRight className="h-4 w-4 text-[#001A5B]" />
              </Button>
            </div>
          </div>

          <div 
            id="meetings-scroll"
            className="flex overflow-x-auto gap-3 sm:gap-4 pb-4 -mx-4 sm:mx-0 px-4 sm:px-0 scroll-smooth hide-scrollbar"
          >
            {sortMeetings(upcomingMeetings).map((meeting) => {
              const isStarting = meeting.isStarting
              
              let topLabel = 'Today'
              let bottomLabel = meeting.startTime
              let isAlert = isStarting

              return (
                <div 
                  key={meeting.id} 
                  className={`bg-white p-4 sm:p-5 rounded-xl flex-none w-[320px] sm:w-[350px] flex flex-col justify-between transition-all duration-200 ${
                    isAlert
                      ? 'border border-red-300 bg-red-50/40 shadow-lg hover:shadow-xl hover:border-red-400' 
                      : 'border border-[#E2E7F0] shadow-sm hover:shadow-md hover:border-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500 font-normal leading-tight">
                        {isStarting ? 'Starting in' : topLabel}
                      </span>
                      <span className={`text-xs sm:text-sm font-semibold leading-tight mt-0.5 ${
                        isAlert ? 'text-red-600' : 'text-gray-800'
                      }`}>
                        {bottomLabel}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1 sm:space-x-1.5">
                      {isAlert && (
                        <Button 
                          size="sm" 
                          className="bg-red-500 hover:bg-red-600 text-white text-xs sm:text-sm h-8 px-3 rounded-md font-medium shadow-sm transition-all hover:scale-105"
                          onClick={() => router.push('/meeting/join')}
                        >
                          Connect
                        </Button>
                      )}
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="h-8 w-8 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                        title="Copy link"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="h-8 w-8 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                        title="Edit meeting"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#001A5B] mb-2 line-clamp-1">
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
            <h2 className="text-lg sm:text-xl font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
              Stats
            </h2>
            <select 
              className="text-sm border border-[#E2E7F0] rounded-lg px-3 py-2 text-[#001A5B] bg-white hover:border-[#001A5B]/50 hover:shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#001A5B]/30 focus:border-transparent"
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
            {stats.map((stat, index) => {
              return (
                <div 
                  key={index} 
                  className="bg-white p-4 sm:p-5 rounded-xl border border-[#E2E7F0] transition-all duration-200 shadow-sm hover:shadow-md hover:border-gray-300"
                >
                  <div className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2 text-[#001A5B]">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600 font-medium mb-1">{stat.label}</div>
                  <div className={`text-xs sm:text-sm font-semibold flex items-center ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <span className="mr-1">{stat.changeType === 'positive' ? '↑' : '↓'}</span>
                    {stat.change}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-[#001A5B] flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                My Tasks
              </h2>
              <Button 
                variant="ghost" 
                className="text-[#001A5B] hover:bg-[#001A5B]/10"
                onClick={() => router.push('/tasks')}
              >
                View All
              </Button>
            </div>
            <div className="bg-white rounded-xl overflow-hidden border border-[#E2E7F0] transition-all duration-200 shadow-sm hover:shadow-md hover:border-gray-300">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Task</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Assigned By</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Due Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {tasks.map((task, index) => (
                    <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-900">{task.title}</td>
                      <td className="px-4 py-3 text-gray-600">{task.assignedBy}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          task.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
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
              <h2 className="text-xl font-semibold text-[#001A5B] flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                Recent Call Logs
              </h2>
              <Button 
                variant="ghost" 
                className="text-[#001A5B] hover:bg-[#001A5B]/10"
                onClick={() => router.push('/deskphone')}
              >
                View All
              </Button>
            </div>
            <div className="space-y-3">
              {callLogs.map((log, index) => (
                <div 
                  key={index} 
                  className="bg-white p-4 rounded-xl border border-[#E2E7F0] flex items-center justify-between transition-all duration-200 group shadow-sm hover:shadow-md hover:border-gray-300"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#001A5B]/10 to-[#000d2e]/10 rounded-full flex items-center justify-center group-hover:from-[#001A5B]/20 group-hover:to-[#000d2e]/20 transition-all duration-200">
                      <Users className="h-5 w-5 text-[#001A5B]" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{log.name || log.number}</div>
                      <div className="text-sm text-gray-500">
                        VIA {log.via} {log.extension && <span className="text-blue-600 font-medium">{log.extension}</span>}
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
