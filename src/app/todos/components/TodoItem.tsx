'use client'

import { Button } from '@/components/ui/button'
import { Calendar, MessageSquare } from 'lucide-react'
import Image from 'next/image'
import type { Todo, Label } from '../types'

interface TodoItemProps {
  todo: Todo
  onStatusChange: (id: string, status: Todo['status']) => void
  onSelect: (todo: Todo) => void
  labels: Label[]
}

export function TodoItem({ todo, onStatusChange, onSelect, labels }: TodoItemProps) {
  const getLabelById = (id: string) => labels.find(label => label.id === id)

  return (
    <div 
      className="bg-white rounded-lg border border-[#E2E7F0] shadow-sm p-4 hover:shadow-md hover:border-gray-300 transition-all cursor-pointer"
      onClick={() => onSelect(todo)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            {todo.labels?.map(labelId => {
              const label = getLabelById(labelId)
              if (!label) return null
              return (
                <span
                  key={label.id}
                  className="px-2 py-1 rounded-full text-xs font-medium"
                  style={{ 
                    backgroundColor: label.color,
                    color: '#1F2937',
                  }}
                >
                  {label.name}
                </span>
              )
            })}
          </div>
          <h3 className="text-sm font-medium text-gray-900 mb-1">{todo.title}</h3>
          <div className="flex items-center space-x-4 mb-2">
            <button className="flex items-center space-x-1 text-gray-500 text-sm hover:text-[#001A5B] transition-colors">
              <Calendar className="h-4 w-4" />
              <span>{todo.dueDate}</span>
            </button>

            {todo.assignee && (
              <div className="flex items-center space-x-2">
                <Image
                  src={todo.assignee.avatar}
                  alt={todo.assignee.name}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                <span className="text-sm text-gray-600">{todo.assignee.name}</span>
              </div>
            )}

            {todo.labels && todo.labels.map((label) => (
              <span
                key={label}
                className={`px-2 py-1 rounded-md text-xs font-medium ${
                  label === 'eMortgage' ? 'bg-orange-100 text-orange-800' :
                  label === 'eSign' ? 'bg-green-100 text-green-800' :
                  'bg-blue-100 text-blue-800'
                }`}
              >
                {label}
              </span>
            ))}

            {!todo.labels?.length && (
              <button className="text-gray-500 text-sm hover:text-[#001A5B] transition-colors">
                + Add Label
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button 
            className="text-gray-500 hover:text-[#001A5B] flex items-center space-x-1 transition-colors"
            onClick={(e) => {
              e.stopPropagation()
              onStatusChange(todo.id, 'In Review')
            }}
          >
            <span className="text-sm">Move to Review</span>
          </button>
          <button 
            className="text-gray-500 hover:text-[#001A5B] flex items-center space-x-1 transition-colors"
            onClick={(e) => {
              e.stopPropagation()
              onStatusChange(todo.id, 'Done')
            }}
          >
            <span className="text-sm">Mark as Done</span>
          </button>
        </div>
      </div>
    </div>
  )
} 