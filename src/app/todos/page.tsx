'use client'

import { useState } from 'react'
import { Search, Plus, Calendar, ChevronDown, X, Upload, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { NewTodoModal } from './components/NewTodoModal'
import { TodoDetailView } from './components/TodoDetailView'
import { TodoItem } from './components/TodoItem'
import type { Todo, Label } from './types'
import { ManageLabelsDialog } from './components/ManageLabelsDialog'

const dummyTodos: Todo[] = [
  {
    id: '1',
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod',
    assignee: {
      name: 'Amy Thompson',
      avatar: 'https://picsum.photos/id/1027/40/40'
    },
    dueDate: 'Add Due Date',
    labels: ['1'],
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod',
    status: 'In Review',
    section: 'Today'
  },
  {
    id: '2',
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod',
    dueDate: 'Today',
    assignee: {
      name: 'Bane Woods',
      avatar: 'https://picsum.photos/id/1025/40/40'
    },
    labels: ['2'],
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod',
    status: 'Done',
    section: 'Today'
  },
  {
    id: '3',
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod',
    dueDate: 'Today',
    assignee: {
      name: 'Bane Woods',
      avatar: 'https://picsum.photos/id/1025/40/40'
    },
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod',
    status: 'In Progress',
    section: 'Today'
  },
  {
    id: '4',
    title: 'Prepare presentation for next meeting',
    assignee: {
      name: 'John Doe',
      avatar: 'https://picsum.photos/id/1011/40/40'
    },
    dueDate: 'Tomorrow',
    labels: ['3'],
    description: 'Prepare slides and notes for the upcoming meeting.',
    status: 'In Progress',
    section: 'Tomorrow'
  },
  {
    id: '5',
    title: 'Review quarterly financial report',
    assignee: {
      name: 'Jane Smith',
      avatar: 'https://picsum.photos/id/1012/40/40'
    },
    dueDate: 'Next Week',
    labels: ['1', '2'],
    description: 'Ensure all figures are accurate and up to date.',
    status: 'In Review',
    section: 'Next Week'
  },
  {
    id: '6',
    title: 'Update client information database',
    assignee: {
      name: 'Alice Johnson',
      avatar: 'https://picsum.photos/id/1013/40/40'
    },
    dueDate: 'Later',
    labels: ['2'],
    description: 'Add new client details and update existing records.',
    status: 'In Progress',
    section: 'Later'
  }
]

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>(dummyTodos)
  const [showNewTodoModal, setShowNewTodoModal] = useState(false)
  const [activeTab, setActiveTab] = useState<'In Progress' | 'In Review' | 'Done'>('In Progress')
  const [expandedSections, setExpandedSections] = useState({
    today: true,
    tomorrow: true,
    nextWeek: true,
    later: true
  })
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null)
  const [labelsDialogOpen, setLabelsDialogOpen] = useState(false)
  
  const [labels, setLabels] = useState<Label[]>([
    { 
      id: '1', 
      name: 'eMortgage', 
      color: '#FFE4C4'
    },
    { 
      id: '2', 
      name: 'eSign', 
      color: '#E0FFE0'
    },
    { 
      id: '3', 
      name: 'Loans', 
      color: '#E0E0FF'
    }
  ])

  const [newTodo, setNewTodo] = useState({
    title: '',
    description: '',
    selectedLabels: [] as string[],
    dueDate: '',
    assignee: {
      name: 'Bane Woods',
      avatar: 'https://picsum.photos/id/1025/40/40'
    }
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleAddTodo = () => {
    const todo: Todo = {
      id: Math.random().toString(),
      title: newTodo.title,
      description: newTodo.description,
      labels: newTodo.selectedLabels,
      dueDate: newTodo.dueDate || 'Add Due Date',
      assignee: newTodo.assignee,
      status: 'In Progress',
      section: 'Today'
    }

    setTodos(prev => [todo, ...prev])
    setShowNewTodoModal(false)
    setNewTodo({
      title: '',
      description: '',
      selectedLabels: [],
      dueDate: '',
      assignee: {
        name: 'Bane Woods',
        avatar: 'https://picsum.photos/id/1025/40/40'
      }
    })
  }

  const handleStatusChange = (todoId: string, newStatus: Todo['status']) => {
    setTodos(prev => prev.map(todo => 
      todo.id === todoId ? { ...todo, status: newStatus } : todo
    ))
  }

  const filteredTodos = todos.filter(todo => todo.status === activeTab)

  const groupedTodos = {
    today: filteredTodos.filter(todo => todo.section === 'Today'),
    tomorrow: filteredTodos.filter(todo => todo.section === 'Tomorrow'),
    nextWeek: filteredTodos.filter(todo => todo.section === 'Next Week'),
    later: filteredTodos.filter(todo => todo.section === 'Later')
  }

  const handleAddLabel = (newLabel: Omit<Label, 'id'>) => {
    setLabels([...labels, { ...newLabel, id: crypto.randomUUID() }])
  }

  const handleUpdateLabel = (id: string, updatedLabel: Partial<Label>) => {
    setLabels(labels.map(label => 
      label.id === id ? { ...label, ...updatedLabel } : label
    ))
  }

  const handleDeleteLabel = (id: string) => {
    setLabels(labels.filter(label => label.id !== id))
  }

  const getLabelById = (id: string) => labels.find(label => label.id === id)

  return (
    <div className="flex-1 min-h-screen bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50">
      <div className="border-b border-[#E2E7F0] bg-white/80 backdrop-blur-sm">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">To-Dos</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline"
                onClick={() => setLabelsDialogOpen(true)}
                className="border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all"
              >
                Manage Labels
              </Button>
              <Button 
                className="flex items-center space-x-2 bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-md transition-shadow"
                onClick={() => setShowNewTodoModal(true)}
              >
                <Plus className="h-4 w-4" />
                <span>Add New</span>
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-8">
            {['In Progress', 'In Review', 'Done'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as 'In Progress' | 'In Review' | 'Done')}
                className={`pb-2 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'text-[#001A5B] border-b-2 border-[#001A5B]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Todo List Content */}
      <div className="p-6">
        {/* Today & Unscheduled Section */}
        <div className="mb-8">
          <div 
            className="flex items-center space-x-2 mb-4 cursor-pointer group"
            onClick={() => toggleSection('today')}
          >
            <div className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full"></div>
            <h2 className="text-sm font-medium text-gray-900">Today & Unscheduled</h2>
            <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {groupedTodos.today.length}
            </span>
            <ChevronDown className={`h-4 w-4 text-gray-500 transform transition-transform ${
              expandedSections.today ? '' : '-rotate-90'
            }`} />
          </div>

          {expandedSections.today && (
            <div className="space-y-4">
              {groupedTodos.today.map((todo) => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo} 
                  onStatusChange={handleStatusChange}
                  onSelect={setSelectedTodo}
                  labels={labels}
                />
              ))}
            </div>
          )}
        </div>

        {/* Tomorrow Section */}
        <div className="mb-8">
          <div 
            className="flex items-center space-x-2 mb-4 cursor-pointer group"
            onClick={() => toggleSection('tomorrow')}
          >
            <div className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full"></div>
            <h2 className="text-sm font-medium text-gray-900">Tomorrow</h2>
            <span className="bg-gray-200 text-gray-600 text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {groupedTodos.tomorrow.length}
            </span>
            <ChevronDown className={`h-4 w-4 text-gray-500 transform transition-transform ${
              expandedSections.tomorrow ? '' : '-rotate-90'
            }`} />
          </div>

          {expandedSections.tomorrow && (
            <div className="space-y-4">
              {groupedTodos.tomorrow.map((todo) => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo} 
                  onStatusChange={handleStatusChange}
                  onSelect={setSelectedTodo}
                  labels={labels}
                />
              ))}
            </div>
          )}
        </div>

        {/* Next Week Section */}
        <div className="mb-8">
          <div 
            className="flex items-center space-x-2 mb-4 cursor-pointer group"
            onClick={() => toggleSection('nextWeek')}
          >
            <div className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full"></div>
            <h2 className="text-sm font-medium text-gray-900">Next Week</h2>
            <span className="bg-gray-200 text-gray-600 text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {groupedTodos.nextWeek.length}
            </span>
            <ChevronDown className={`h-4 w-4 text-gray-500 transform transition-transform ${
              expandedSections.nextWeek ? '' : '-rotate-90'
            }`} />
          </div>

          {expandedSections.nextWeek && (
            <div className="space-y-4">
              {groupedTodos.nextWeek.map((todo) => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo} 
                  onStatusChange={handleStatusChange}
                  onSelect={setSelectedTodo}
                  labels={labels}
                />
              ))}
            </div>
          )}
        </div>

        {/* Later Section */}
        <div>
          <div 
            className="flex items-center space-x-2 mb-4 cursor-pointer group"
            onClick={() => toggleSection('later')}
          >
            <div className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full"></div>
            <h2 className="text-sm font-medium text-gray-900">Later</h2>
            <span className="bg-gray-200 text-gray-600 text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {groupedTodos.later.length}
            </span>
            <ChevronDown className={`h-4 w-4 text-gray-500 transform transition-transform ${
              expandedSections.later ? '' : '-rotate-90'
            }`} />
          </div>

          {expandedSections.later && (
            <div className="space-y-4">
              {groupedTodos.later.map((todo) => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo} 
                  onStatusChange={handleStatusChange}
                  onSelect={setSelectedTodo}
                  labels={labels}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* New Todo Modal */}
      {showNewTodoModal && (
        <NewTodoModal
          newTodo={newTodo}
          setNewTodo={setNewTodo}
          onClose={() => setShowNewTodoModal(false)}
          onSubmit={handleAddTodo}
          availableLabels={labels}
        />
      )}

      {/* Todo Detail View */}
      {selectedTodo && (
        <TodoDetailView
          todo={selectedTodo}
          onClose={() => setSelectedTodo(null)}
        />
      )}

      <ManageLabelsDialog
        open={labelsDialogOpen}
        onOpenChange={setLabelsDialogOpen}
        labels={labels}
        onAddLabel={handleAddLabel}
        onUpdateLabel={handleUpdateLabel}
        onDeleteLabel={handleDeleteLabel}
      />
    </div>
  )
} 