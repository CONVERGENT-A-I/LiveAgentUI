'use client'

import { X, Upload, Pencil, MessageSquare, Paperclip, Plus } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { FaGoogleDrive, FaDropbox, FaMicrosoft } from 'react-icons/fa';

interface TodoDetailViewProps {
  todo: {
    title: string
    description: string
    assignee?: {
      name: string
      avatar: string
    }
    dueDate?: string
    labels?: string[]
    status: string
  }
  onClose: () => void
}

export function TodoDetailView({ todo, onClose }: TodoDetailViewProps) {
  return (
    <div className="fixed inset-y-0 right-0 w-[500px] bg-white shadow-lg border-l border-gray-200 z-50">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <div className="flex space-x-4">
            <button className="text-gray-500 hover:text-gray-700">
              <X className="h-5 w-5" onClick={onClose} />
            </button>
            <div className="flex space-x-4">
              <button className="text-gray-500 hover:text-gray-700">Mark as Done</button>
              <button className="text-gray-500 hover:text-gray-700">Move to Review</button>
              <button className="text-gray-500 hover:text-gray-700">
                <Pencil className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Title and Status */}
          <div className="mb-6">
            <h2 className="text-xl font-medium text-gray-900 mb-2">{todo.title}</h2>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Image
                  src={todo.assignee?.avatar || ''}
                  alt={todo.assignee?.name || ''}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                <span className="text-sm text-gray-600">{todo.assignee?.name}</span>
              </div>
              {todo.labels?.map((label) => (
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
              <span className="text-sm text-gray-500">In Progress</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Description</h3>
            <p className="text-sm text-gray-600">{todo.description}</p>
            <button className="text-sm text-gray-500 hover:text-gray-700 mt-2">more</button>
          </div>

          {/* Attachments */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Attachments(3)</h3>
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-center space-x-2">
                <Upload className="h-5 w-5 text-gray-400" />
                <span className="text-sm text-gray-600">
                  Click to upload attachment or drag and drop files
                </span>
              </div>
              <div className="flex justify-center mt-2 space-x-4">
                <FaGoogleDrive size={20} />
                <FaDropbox size={20} />
                <FaMicrosoft size={20} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Paperclip className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium">File name.pdf</p>
                    <p className="text-xs text-gray-500">1 hour ago, by Bane</p>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <X className="h-4 w-4" />
                </button>
              </div>
              {/* More attachments... */}
            </div>
          </div>

          {/* Comments */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Comments</h3>
            <div className="flex items-start space-x-3 mb-4">
              <Image
                src={todo.assignee?.avatar || ''}
                alt="Current user"
                width={32}
                height={32}
                className="rounded-full"
              />
              <div className="flex-1">
                <textarea
                  placeholder="Add a comment..."
                  className="w-full p-2 border border-gray-200 rounded-md text-sm"
                  rows={1}
                />
                <div className="flex justify-between items-center mt-2">
                  <div className="flex items-center space-x-2">
                    <Paperclip className="h-4 w-4 text-gray-400" />
                    <MessageSquare className="h-4 w-4 text-gray-400" />
                  </div>
                  <Button size="sm">Send</Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Collaborators */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Collaborators:</span>
              <div className="flex -space-x-2">
                <Image
                  src={todo.assignee?.avatar || ''}
                  alt="Collaborator"
                  width={24}
                  height={24}
                  className="rounded-full border-2 border-white"
                />
                {/* More collaborators... */}
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
} 