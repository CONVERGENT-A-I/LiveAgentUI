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
        <DialogHeader>
          <DialogTitle>Add New Todo</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <div className="text-sm text-gray-500 mb-2">Title</div>
            <Input
              value={newTodo.title}
              onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
              placeholder="Enter todo title"
            />
          </div>

          {/* Labels */}
          <div>
            <div className="text-sm text-gray-500 mb-2">Labels</div>
            <div className="flex flex-wrap gap-2">
              {availableLabels.map((label) => (
                <button
                  key={label.id}
                  onClick={() => toggleLabel(label.id)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors`}
                  style={{ 
                    backgroundColor: label.color,
                    color: '#1F2937',
                    border: `1px solid ${label.color}`,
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
              <div className="text-sm text-gray-500 mb-2">Assignee</div>
              <button className="flex items-center space-x-2 px-3 py-2 border border-gray-200 rounded-md hover:bg-gray-50 w-full">
                <Image
                  src={newTodo.assignee.avatar}
                  alt={newTodo.assignee.name}
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <span className="text-sm">{newTodo.assignee.name}</span>
              </button>
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-500 mb-2">Due Date</div>
              <Input
                type="date"
                value={newTodo.dueDate}
                onChange={(e) => setNewTodo({...newTodo, dueDate: e.target.value})}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="text-sm text-gray-500 mb-2">Description</div>
            <Textarea
              value={newTodo.description}
              onChange={(e) => setNewTodo({...newTodo, description: e.target.value})}
              placeholder="Enter todo description"
              className="h-32"
            />
          </div>

          {/* URL Input */}
          <div>
            <div className="text-sm text-gray-500 mb-2">URL (optional)</div>
            <Input
              type="url"
              placeholder="https://example.com"
            />
          </div>

          {/* File Upload */}
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-center space-x-2">
              <Upload className="h-5 w-5 text-gray-400" />
              <span className="text-sm text-gray-600">
                Click to upload attachment or drag and drop files
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={onSubmit}>
              Add Todo
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
} 