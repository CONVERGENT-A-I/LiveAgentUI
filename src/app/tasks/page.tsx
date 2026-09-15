'use client'

import { useState } from 'react'
import { Search, ChevronDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from 'next/image'
import { AddTaskModal, TaskFormData } from '@/components/add-task-modal'

interface Task {
  id: string
  title: string
  address: string
  ulad: string
  loanNumber: string
  assignee: {
    name: string
    avatar: string
  }
  status: string
  progress: number
  applicationInitiatedDate: string
  forecastingClosingDate: string
}

const tasks: Task[] = [
  {
    id: '1',
    title: 'Linda Khoury',
    address: '12713927',
    ulad: '1H8127BQR',
    loanNumber: '1H8127BQR',
    assignee: {
      name: 'Mike Males',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike'
    },
    status: 'Application Initiated',
    progress: 50,
    applicationInitiatedDate: 'Thu, March 2, 2022',
    forecastingClosingDate: 'Fri, March 31, 2022'
  },
  {
    id: '2',
    title: 'Linda Khoury',
    address: '12713927',
    ulad: '1H8127BQR',
    loanNumber: '1H8127BQR',
    assignee: {
      name: 'Berry Halmark',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Berry'
    },
    status: 'Sent to Processing',
    progress: 20,
    applicationInitiatedDate: 'Thu, March 2, 2022',
    forecastingClosingDate: 'Fri, March 31, 2022'
  },
  {
    id: '3',
    title: 'Mike Males',
    address: '12713927',
    ulad: '1H8127BQR',
    loanNumber: '1H8127BQR',
    assignee: {
      name: 'Amy Thompson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amy'
    },
    status: 'Submitted to Underwriting',
    progress: 30,
    applicationInitiatedDate: 'Thu, March 2, 2022',
    forecastingClosingDate: 'Fri, March 31, 2022'
  },
  {
    id: '4',
    title: 'Linda Khoury',
    address: '12713927',
    ulad: '1H8127BQR',
    loanNumber: '1H8127BQR',
    assignee: {
      name: 'Amy Thompson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amy'
    },
    status: 'Submitted to Underwriting',
    progress: 40,
    applicationInitiatedDate: 'Thu, March 2, 2022',
    forecastingClosingDate: 'Fri, March 31, 2022'
  },
  {
    id: '5',
    title: 'Linda Khoury',
    address: '12713927',
    ulad: '1H8127BQR',
    loanNumber: '1H8127BQR',
    assignee: {
      name: 'Berry Halmark',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Berry'
    },
    status: 'Resubmitted',
    progress: 10,
    applicationInitiatedDate: 'Thu, March 2, 2022',
    forecastingClosingDate: 'Fri, March 31, 2022'
  }
]

export default function TasksPage() {
  const router = useRouter()
  const [showAddModal, setShowAddModal] = useState(false)
  const [tasksList, setTasksList] = useState<Task[]>(tasks)
  const [filters, setFilters] = useState({
    title: '',
    address: '',
    ulad: '',
    loanNumber: '',
    assignee: '',
    status: '',
    applicationDate: '',
    closingDate: ''
  })

  // Unique values für Filter-Dropdowns
  const uniqueValues = {
    status: [...new Set(tasksList.map(task => task.status))],
    assignees: [...new Set(tasksList.map(task => task.assignee.name))]
  }

  const handleAddTask = (newTask: TaskFormData) => {
    const task: Task = {
      id: String(tasksList.length + 1),
      title: newTask.title,
      address: newTask.address,
      ulad: newTask.ulad,
      loanNumber: newTask.loanNumber,
      assignee: {
        name: newTask.assignee,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newTask.assignee}`
      },
      status: newTask.status,
      progress: 0,
      applicationInitiatedDate: new Date(newTask.applicationInitiatedDate).toLocaleDateString('en-US', { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      forecastingClosingDate: new Date(newTask.forecastingClosingDate).toLocaleDateString('en-US', { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    }
    setTasksList(prev => [task, ...prev])
    console.log('New task added:', task)
  }

  const filteredTasks = tasksList.filter(task => {
    return (
      (!filters.title || task.title.toLowerCase().includes(filters.title.toLowerCase())) &&
      (!filters.address || task.address.toLowerCase().includes(filters.address.toLowerCase())) &&
      (!filters.ulad || task.ulad.toLowerCase().includes(filters.ulad.toLowerCase())) &&
      (!filters.loanNumber || task.loanNumber.toLowerCase().includes(filters.loanNumber.toLowerCase())) &&
      (!filters.assignee || task.assignee.name.toLowerCase().includes(filters.assignee.toLowerCase())) &&
      (!filters.status || task.status === filters.status) &&
      (!filters.applicationDate || task.applicationInitiatedDate.includes(filters.applicationDate)) &&
      (!filters.closingDate || task.forecastingClosingDate.includes(filters.closingDate))
    )
  })

  const clearFilters = () => {
    setFilters({
      title: '',
      address: '',
      ulad: '',
      loanNumber: '',
      assignee: '',
      status: '',
      applicationDate: '',
      closingDate: ''
    })
  }

  return (
    <div className="flex-1 bg-gray-50">
      <AddTaskModal 
        open={showAddModal} 
        onOpenChange={setShowAddModal}
        onSave={handleAddTask}
      />
      
      {/* Header */}
      <div className="border-b bg-white">
        <div className="flex items-center justify-between px-6 py-4">
        <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Tasks</h1>
              <p className="text-sm text-gray-500">All Workflows</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
            <Button onClick={() => setShowAddModal(true)}>Add New</Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Filter Row */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="grid grid-cols-4 gap-4">
            {/* Title Filter */}
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Title</label>
              <Input
                placeholder="Filter by title"
                value={filters.title}
                onChange={(e) => setFilters({ ...filters, title: e.target.value })}
              />
            </div>

            {/* Address Filter */}
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Address</label>
              <Input
                placeholder="Filter by address"
                value={filters.address}
                onChange={(e) => setFilters({ ...filters, address: e.target.value })}
              />
            </div>

            {/* ULAD Filter */}
            <div>
              <label className="text-sm text-gray-500 mb-1 block">ULAD</label>
              <Input
                placeholder="Filter by ULAD"
                value={filters.ulad}
                onChange={(e) => setFilters({ ...filters, ulad: e.target.value })}
              />
            </div>

            {/* Loan Number Filter */}
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Loan Number</label>
              <Input
                placeholder="Filter by loan number"
                value={filters.loanNumber}
                onChange={(e) => setFilters({ ...filters, loanNumber: e.target.value })}
              />
            </div>

            {/* Assignee Filter Dropdown */}
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Assignee</label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between">
                    {filters.assignee || 'Select Assignee'}
                    <ChevronDown className="h-4 w-4 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[200px]">
                  {uniqueValues.assignees.map((assignee) => (
                    <DropdownMenuItem
                      key={assignee}
                      onClick={() => setFilters({ ...filters, assignee })}
                    >
                      {assignee}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Status Filter Dropdown */}
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Status</label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between">
                    {filters.status || 'Select Status'}
                    <ChevronDown className="h-4 w-4 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[200px]">
                  {uniqueValues.status.map((status) => (
                    <DropdownMenuItem
                      key={status}
                      onClick={() => setFilters({ ...filters, status })}
                    >
                      {status}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Date Filters */}
            <div>
              <label className="text-sm text-gray-500 mb-1 block">Application Date</label>
              <Input
                type="date"
                value={filters.applicationDate}
                onChange={(e) => setFilters({ ...filters, applicationDate: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm text-gray-500 mb-1 block">Closing Date</label>
              <Input
                type="date"
                value={filters.closingDate}
                onChange={(e) => setFilters({ ...filters, closingDate: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Tasks Table */}
        <div className="bg-white rounded-lg shadow">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ULAD</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan Number</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Application Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Closing Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTasks.map((task) => (
                  <tr 
                    key={task.id}
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => router.push(`/tasks/${task.id}`)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{task.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{task.address}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{task.ulad}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{task.loanNumber}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img 
                          src={task.assignee.avatar} 
                          alt="" 
                          className="h-8 w-8 rounded-full"
                        />
                        <span className="ml-2 text-sm text-gray-900">{task.assignee.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        task.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        task.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                          className="bg-blue-600 h-2.5 rounded-full" 
                          style={{ width: `${task.progress}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{task.applicationInitiatedDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{task.forecastingClosingDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
} 