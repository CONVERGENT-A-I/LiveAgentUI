'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Calendar, X, Upload } from 'lucide-react'
import Image from 'next/image'
import type { Label } from '../types'

interface NewTodoModalProps {
  newTodo: {
    title: string
    description: string
    selectedLabels: string[]
    dueDate: string
    assignee: {
      name: string
      avatar: string
    }
  }
  setNewTodo: (todo: NewTodoModalProps['newTodo'] | ((prev: NewTodoModalProps['newTodo']) => NewTodoModalProps['newTodo'])) => void
  onClose: () => void
  onSubmit: () => void
  availableLabels: Label[]
}

export function NewTodoModal({
  newTodo,
  setNewTodo,
  onClose,
  onSubmit,
  availableLabels
}: NewTodoModalProps) {
  const toggleLabel = (labelId: string) => {
    setNewTodo((prev: NewTodoModalProps['newTodo']) => ({
      ...prev,
      selectedLabels: prev.selectedLabels.includes(labelId)
        ? prev.selectedLabels.filter((id: string) => id !== labelId)
        : [...prev.selectedLabels, labelId]
    }))
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader className="relative pb-4 border-b border-[#E2E7F0]">
          <div className="flex items-center space-x-2">
            <div className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full"></div>
            <DialogTitle className="text-gray-900">Add New Todo</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          {/* Title */}
          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">Title</div>
            <Input
              value={newTodo.title}
              onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
              placeholder="Enter todo title"
              className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
            />
          </div>

          {/* Labels */}
          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">Labels</div>
            <div className="flex flex-wrap gap-2">
              {availableLabels.map((label) => (
                <button
                  key={label.id}
                  onClick={() => toggleLabel(label.id)}
                  className={`px-3 py-1 rounded-full text-sm transition-all`}
                  style={{ 
                    backgroundColor: label.color,
                    color: '#1F2937',
                    border: `2px solid ${newTodo.selectedLabels.includes(label.id) ? '#001A5B' : label.color}`,
                    opacity: newTodo.selectedLabels.includes(label.id) ? 1 : 0.6
                  }}
                >
                  {label.name}
                </button>
              ))}
            </div>
          </div>

          {/* Assignee and Date */}
          <div className="flex space-x-4">
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-700 mb-2">Assignee</div>
              <button className="flex items-center space-x-2 px-3 py-2 border border-[#E2E7F0] rounded-md hover:border-gray-300 hover:shadow-sm transition-all w-full">
                <Image
                  src={newTodo.assignee.avatar}
                  alt={newTodo.assignee.name}
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <span className="text-sm text-gray-900">{newTodo.assignee.name}</span>
              </button>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-700 mb-2">Due Date</div>
              <Input
                type="date"
                value={newTodo.dueDate}
                onChange={(e) => setNewTodo({...newTodo, dueDate: e.target.value})}
                className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">Description</div>
            <Textarea
              value={newTodo.description}
              onChange={(e) => setNewTodo({...newTodo, description: e.target.value})}
              placeholder="Enter todo description"
              className="h-32 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
            />
          </div>

          {/* URL Input */}
          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">URL (optional)</div>
            <Input
              type="url"
              placeholder="https://example.com"
              className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
            />
          </div>

          {/* File Upload */}
          <div className="border-2 border-dashed border-[#E2E7F0] rounded-lg p-4 hover:border-[#001A5B]/30 transition-colors">
            <div className="flex items-center justify-center space-x-2">
              <Upload className="h-5 w-5 text-gray-400" />
              <span className="text-sm text-gray-600">
                Click to upload attachment or drag and drop files
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button 
              variant="outline" 
              onClick={onClose}
              className="border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all"
            >
              Cancel
            </Button>
            <Button 
              onClick={onSubmit}
              className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-md transition-shadow"
            >
              Add Todo
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
} 