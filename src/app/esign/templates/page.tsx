'use client'

import { Search, FileText, MoreHorizontal, Plus, Filter, ChevronDown, Check, Edit, Archive, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useState } from 'react'
import { CreateTemplateModal } from '@/components/create-template-modal'
import { TemplatePreviewModal } from '@/components/template-preview-modal'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

interface Template {
  id: string
  name: string
  documents: number
  signers: number
  assignees: {
    name: string
    avatar: string
  }[]
  hasMore?: boolean
}

const templates: Template[] = [
  {
    id: '1',
    name: 'Template Name',
    documents: 4,
    signers: 3,
    assignees: [
      { name: 'User 1', avatar: 'https://picsum.photos/id/1015/40/40' },
      { name: 'User 2', avatar: 'https://picsum.photos/id/1014/40/40' },
      { name: 'User 3', avatar: 'https://picsum.photos/id/1013/40/40' }
    ],
    hasMore: true
  },
  {
    id: '2',
    name: 'Template Name',
    documents: 1,
    signers: 1,
    assignees: [
      { name: 'User 1', avatar: 'https://picsum.photos/id/1012/40/40' }
    ]
  },
  {
    id: '3',
    name: 'Template Name',
    documents: 4,
    signers: 3,
    assignees: [
      { name: 'User 1', avatar: 'https://picsum.photos/id/1011/40/40' },
      { name: 'User 2', avatar: 'https://picsum.photos/id/1010/40/40' },
      { name: 'User 3', avatar: 'https://picsum.photos/id/1009/40/40' }
    ],
    hasMore: true
  }
]

interface Status {
  id: string
  name: string
  count: number
}

const statuses: Status[] = [
  { id: '1', name: 'All', count: 12 },
  { id: '2', name: '1 Signer', count: 4 },
  { id: '3', name: '2 Signers', count: 3 },
  { id: '4', name: '3+ Signers', count: 5 }
]

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [showStatusFilter, setShowStatusFilter] = useState(false)
  const [selectedStatuses, setSelectedStatuses] = useState<Status[]>([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showPreviewModal, setShowPreviewModal] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
  const [showArchiveDialog, setShowArchiveDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [templateToArchive, setTemplateToArchive] = useState<Template | null>(null)
  const [templateToDelete, setTemplateToDelete] = useState<Template | null>(null)

  const toggleStatus = (status: Status) => {
    setSelectedStatuses(prev => {
      const isSelected = prev.find(s => s.id === status.id)
      if (isSelected) {
        return prev.filter(s => s.id !== status.id)
      } else {
        return [...prev, status]
      }
    })
  }

  const clearFilters = () => {
    setSelectedStatuses([])
  }

  const handleCardClick = (template: Template) => {
    setSelectedTemplate(template)
    setShowPreviewModal(true)
  }

  const handleEdit = (template: Template) => {
    // For now, open create modal - in real app would populate with template data
    setShowCreateModal(true)
    setShowPreviewModal(false)
  }

  const handleArchive = (template: Template) => {
    setTemplateToArchive(template)
    setShowArchiveDialog(true)
    setShowPreviewModal(false)
  }

  const handleDelete = (template: Template) => {
    setTemplateToDelete(template)
    setShowDeleteDialog(true)
  }

  const confirmArchive = () => {
    if (templateToArchive) {
      console.log('Archiving template:', templateToArchive.id)
      // In real app: call API to archive template
      setShowArchiveDialog(false)
      setTemplateToArchive(null)
    }
  }

  const confirmDelete = () => {
    if (templateToDelete) {
      console.log('Deleting template:', templateToDelete.id)
      // In real app: call API to delete template
      setShowDeleteDialog(false)
      setTemplateToDelete(null)
    }
  }

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = searchQuery === '' || 
      template.name.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = selectedStatuses.length === 0 || 
      selectedStatuses.some(status => {
        if (status.name === 'All') return true
        if (status.name === '1 Signer') return template.signers === 1
        if (status.name === '2 Signers') return template.signers === 2
        if (status.name === '3+ Signers') return template.signers >= 3
        return false
      })

    return matchesSearch && matchesStatus
  })

  const TemplateCard = ({ template }: { template: Template }) => (
    <div className="bg-white p-5 rounded-xl border border-[#E2E7F0] shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200">
      <div className="flex justify-between items-start mb-4">
        <div 
          className="flex items-center flex-1 cursor-pointer"
          onClick={() => handleCardClick(template)}
        >
          <div className="p-3 bg-[#001A5B]/5 rounded-lg">
            <FileText className="h-5 w-5 text-[#001A5B]" />
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button 
              className="text-gray-400 hover:text-[#001A5B] hover:bg-[#001A5B]/5 rounded-lg p-1.5 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={() => handleEdit(template)} className="cursor-pointer">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleArchive(template)} className="cursor-pointer">
              <Archive className="h-4 w-4 mr-2" />
              Archive
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => handleDelete(template)}
              className="text-red-600 focus:text-red-600 cursor-pointer"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div 
        className="cursor-pointer"
        onClick={() => handleCardClick(template)}
      >
        <h3 className="text-sm font-semibold text-[#001A5B] mb-2 hover:text-[#000d2e] transition-colors">{template.name}</h3>
        <div className="text-xs text-gray-500 mb-4">
          {template.documents} Document • {template.signers} Signers
        </div>
        <div className="flex items-center">
          <div className="flex -space-x-2">
            {template.assignees.map((assignee, idx) => (
              <div key={idx} className="relative">
                <Image
                  src={assignee.avatar}
                  alt={assignee.name}
                  width={28}
                  height={28}
                  className="rounded-full border-2 border-white ring-2 ring-gray-100"
                />
              </div>
            ))}
          </div>
          {template.hasMore && (
            <span className="ml-2 text-xs bg-[#001A5B]/10 text-[#001A5B] px-2 py-1 rounded-full font-medium">+22</span>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50">
      <CreateTemplateModal 
        open={showCreateModal} 
        onOpenChange={setShowCreateModal} 
      />

      {selectedTemplate && (
        <TemplatePreviewModal
          open={showPreviewModal}
          onOpenChange={setShowPreviewModal}
          template={selectedTemplate}
          onEdit={() => handleEdit(selectedTemplate)}
          onArchive={() => handleArchive(selectedTemplate)}
        />
      )}

      {/* Archive Confirmation Dialog */}
      <AlertDialog open={showArchiveDialog} onOpenChange={setShowArchiveDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive Template</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to archive this template? You can restore it later from the archived templates section.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-[#E2E7F0] hover:border-gray-300">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmArchive} className="bg-gradient-to-r from-[#001A5B] to-[#000d2e] hover:shadow-lg">Archive</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Template</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to permanently delete this template? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-[#E2E7F0] hover:border-gray-300">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      <div className="border-b border-gray-200 bg-white shadow-sm">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-2xl font-semibold text-[#001A5B] flex items-center">
                <span className="w-1 h-8 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                Templates
              </h1>
              <p className="text-sm text-gray-500 ml-4">Create and manage templates</p>
            </div>
            <div className="flex space-x-2">
              <Button 
                className="flex items-center space-x-2 bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
                onClick={() => setShowCreateModal(true)}
              >
                <Plus className="h-4 w-4" />
                <span>Create New Template</span>
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search template name"
                className="w-full pl-10 pr-4 py-2.5 border border-[#001A5B]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001A5B]/50 focus:border-transparent transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2 border-[#E2E7F0] hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
                  onClick={() => setShowStatusFilter(!showStatusFilter)}
                >
                  <span>
                    {selectedStatuses.length ? `${selectedStatuses.length} selected` : 'Signers: All'}
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </Button>

                {showStatusFilter && (
                  <div className="absolute z-10 mt-2 w-56 bg-white rounded-lg shadow-lg border border-[#E2E7F0]">
                    <div className="p-2">
                      <div className="max-h-64 overflow-y-auto">
                        {statuses.map((status) => (
                          <div
                            key={status.id}
                            className="flex items-center px-4 py-2 hover:bg-[#001A5B]/5 cursor-pointer rounded-lg transition-colors"
                            onClick={() => toggleStatus(status)}
                          >
                            <div className="flex items-center flex-1">
                              <span className="text-sm">{status.name}</span>
                              <span className="ml-2 text-xs text-gray-500">({status.count})</span>
                            </div>
                            <div className={`w-5 h-5 border rounded-sm flex items-center justify-center
                              ${selectedStatuses.find(s => s.id === status.id) ? 'bg-[#001A5B] border-[#001A5B]' : 'border-gray-300'}`}>
                              {selectedStatuses.find(s => s.id === status.id) && (
                                <Check className="h-3 w-3 text-white" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Button 
                variant="outline" 
                size="sm" 
                className="flex items-center space-x-2 border-[#E2E7F0] hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className={`h-4 w-4 ${showFilters ? 'text-[#001A5B]' : ''}`} />
                <span>Filter</span>
                {selectedStatuses.length > 0 && (
                  <div className="w-5 h-5 rounded-full bg-[#001A5B] text-white text-xs flex items-center justify-center font-semibold">
                    {selectedStatuses.length}
                  </div>
                )}
              </Button>
            </div>
          </div>

          {/* Filter Tags */}
          {showFilters  && (
            <div className="flex items-center space-x-4 mt-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Selected Filters:</span>
                {selectedStatuses.map(status => (
                  <span
                    key={status.id}
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#001A5B]/10 text-[#001A5B]"
                  >
                    {status.name}
                  </span>
                ))}
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[#001A5B] hover:bg-[#001A5B]/10"
                  onClick={clearFilters}
                >
                  Clear All
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="p-6">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-4 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
            Drafts
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredTemplates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>

        {/* Alphabetical Sections */}
        <div className="mt-8">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-4 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              A
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {templates.map((template) => (
              <TemplateCard key={`a-${template.id}`} template={template} />
            ))}
          </div>
        </div>

        <div className="mt-8">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-4 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              B
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {templates.slice(0, 2).map((template) => (
              <TemplateCard key={`b-${template.id}`} template={template} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
} 