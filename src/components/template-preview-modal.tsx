'use client'

import { useState } from 'react'
import { X, FileText, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import Image from 'next/image'

interface TemplatePreviewModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  template: {
    name: string
    documents: number
    signers: number
    assignees: {
      name: string
      avatar: string
    }[]
  }
  onEdit: () => void
  onArchive: () => void
}

type Tab = 'details' | 'sharing'

interface Department {
  name: string
  members: number
}

interface Branch {
  name: string
  address: string
  members: number
}

interface Individual {
  name: string
  title: string
  role?: string
}

export function TemplatePreviewModal({ 
  open, 
  onOpenChange, 
  template,
  onEdit,
  onArchive
}: TemplatePreviewModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('details')

  // Mock data - in real app this would come from props or API
  const signerCounts = {
    moderator: 1,
    signers: 2,
    borrowers: 2,
    notary: 1
  }

  const documents = [
    'Document_Name.pdf',
    'Another_Document.pdf',
    'Final_Agreement.pdf'
  ]

  const departments: Department[] = [
    { name: 'Operations', members: 24 },
    { name: 'Finance', members: 102 }
  ]

  const branches: Branch[] = [
    { 
      name: 'Branch Title A', 
      address: '270 Klein Projekt Str, Euteus, Asheboro(AL), 39207',
      members: 152 
    }
  ]

  const individuals: Individual[] = [
    { name: 'Adam Loos', title: 'Title', role: 'Sales' },
    { name: 'Adam Loos', title: 'Title', role: 'Sales' }
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">{template.name}</DialogTitle>
        </DialogHeader>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'details'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('details')}
          >
            Template Details
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'sharing'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('sharing')}
          >
            Sharing
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-4">
          {activeTab === 'details' ? (
            <div className="space-y-6">
              {/* Required Signers */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Required Signers</h3>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Moderator</p>
                    <p className="text-lg font-semibold">{signerCounts.moderator}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Signer(s)</p>
                    <p className="text-lg font-semibold">{signerCounts.signers}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Borrower(s)</p>
                    <p className="text-lg font-semibold">{signerCounts.borrowers}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Notary</p>
                    <p className="text-lg font-semibold">{signerCounts.notary}</p>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Documents</h3>
                <div className="space-y-2">
                  {documents.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                      <FileText className="h-4 w-4 text-gray-400" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Creator */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-700">Creator</h3>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Image
                    src="https://picsum.photos/id/1005/40/40"
                    alt="Andrew Woods"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Andrew Woods</p>
                    <p className="text-xs text-gray-500">Title</p>
                  </div>
                </div>
              </div>

              {/* Departments */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Department(s)</h3>
                <div className="space-y-2">
                  {departments.map((dept, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-gray-200 rounded">
                          <User className="h-4 w-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{dept.name}</p>
                          <p className="text-xs text-gray-500">{dept.members} Members</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Branches */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Branches</h3>
                <div className="space-y-2">
                  {branches.map((branch, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 bg-gray-200 rounded">
                          <User className="h-4 w-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{branch.name}</p>
                          <p className="text-xs text-gray-500">{branch.members} Members</p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 ml-11">{branch.address}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Individuals */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Individuals</h3>
                <div className="space-y-2">
                  {individuals.map((person, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Image
                          src={`https://picsum.photos/id/${1020 + index}/40/40`}
                          alt={person.name}
                          width={40}
                          height={40}
                          className="rounded-full"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{person.name}</p>
                          <p className="text-xs text-gray-500">{person.title}</p>
                        </div>
                      </div>
                      {person.role && (
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                          {person.role}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 mt-6">
          <Button
            variant="ghost"
            onClick={onArchive}
            className="text-gray-600 hover:text-gray-900"
          >
            Archive This Template
          </Button>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={onEdit}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Edit Template
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
