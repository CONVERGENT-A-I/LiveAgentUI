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
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            {template.name}
          </DialogTitle>
        </DialogHeader>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-all ${
              activeTab === 'details'
                ? 'border-[#001A5B] text-[#001A5B]'
                : 'border-transparent text-gray-500 hover:text-[#001A5B]'
            }`}
            onClick={() => setActiveTab('details')}
          >
            Template Details
          </button>
          <button
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-all ${
              activeTab === 'sharing'
                ? 'border-[#001A5B] text-[#001A5B]'
                : 'border-transparent text-gray-500 hover:text-[#001A5B]'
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
                <h3 className="text-sm font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Required Signers
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-[#001A5B]/5 p-4 rounded-lg border border-[#E2E7F0]">
                    <p className="text-xs text-gray-600 font-medium mb-1">Moderator</p>
                    <p className="text-2xl font-bold text-[#001A5B]">{signerCounts.moderator}</p>
                  </div>
                  <div className="bg-[#001A5B]/5 p-4 rounded-lg border border-[#E2E7F0]">
                    <p className="text-xs text-gray-600 font-medium mb-1">Signer(s)</p>
                    <p className="text-2xl font-bold text-[#001A5B]">{signerCounts.signers}</p>
                  </div>
                  <div className="bg-[#001A5B]/5 p-4 rounded-lg border border-[#E2E7F0]">
                    <p className="text-xs text-gray-600 font-medium mb-1">Borrower(s)</p>
                    <p className="text-2xl font-bold text-[#001A5B]">{signerCounts.borrowers}</p>
                  </div>
                  <div className="bg-[#001A5B]/5 p-4 rounded-lg border border-[#E2E7F0]">
                    <p className="text-xs text-gray-600 font-medium mb-1">Notary</p>
                    <p className="text-2xl font-bold text-[#001A5B]">{signerCounts.notary}</p>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div>
                <h3 className="text-sm font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Documents
                </h3>
                <div className="space-y-2">
                  {documents.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-[#001A5B]/5 rounded-lg border border-[#E2E7F0] hover:border-gray-300 transition-all">
                      <FileText className="h-5 w-5 text-[#001A5B]" />
                      <span className="text-sm font-medium text-gray-700">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Creator */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-[#001A5B] flex items-center">
                    <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                    Creator
                  </h3>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-[#001A5B]/5 rounded-lg border border-[#E2E7F0]">
                  <Image
                    src="https://picsum.photos/id/1005/40/40"
                    alt="Andrew Woods"
                    width={40}
                    height={40}
                    className="rounded-full ring-2 ring-white"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#001A5B]">Andrew Woods</p>
                    <p className="text-xs text-gray-500">Title</p>
                  </div>
                </div>
              </div>

              {/* Departments */}
              <div>
                <h3 className="text-sm font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Department(s)
                </h3>
                <div className="space-y-2">
                  {departments.map((dept, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-[#001A5B]/5 rounded-lg border border-[#E2E7F0] hover:border-gray-300 transition-all">
                      <div className="flex items-center space-x-3">
                        <div className="p-2.5 bg-white rounded-lg border border-[#001A5B]/20">
                          <User className="h-4 w-4 text-[#001A5B]" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#001A5B]">{dept.name}</p>
                          <p className="text-xs text-gray-500">{dept.members} Members</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Branches */}
              <div>
                <h3 className="text-sm font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Branches
                </h3>
                <div className="space-y-2">
                  {branches.map((branch, index) => (
                    <div key={index} className="p-4 bg-[#001A5B]/5 rounded-lg border border-[#E2E7F0] hover:border-gray-300 transition-all">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2.5 bg-white rounded-lg border border-[#001A5B]/20">
                          <User className="h-4 w-4 text-[#001A5B]" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#001A5B]">{branch.name}</p>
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
                <h3 className="text-sm font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Individuals
                </h3>
                <div className="space-y-2">
                  {individuals.map((person, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-[#001A5B]/5 rounded-lg border border-[#E2E7F0] hover:border-gray-300 transition-all">
                      <div className="flex items-center space-x-3">
                        <Image
                          src={`https://picsum.photos/id/${1020 + index}/40/40`}
                          alt={person.name}
                          width={40}
                          height={40}
                          className="rounded-full ring-2 ring-white"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#001A5B]">{person.name}</p>
                          <p className="text-xs text-gray-500">{person.title}</p>
                        </div>
                      </div>
                      {person.role && (
                        <span className="text-xs px-2.5 py-1 bg-[#001A5B]/10 text-[#001A5B] rounded-full font-semibold">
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
            className="text-gray-600 hover:text-[#001A5B] hover:bg-[#001A5B]/5"
          >
            Archive This Template
          </Button>
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-[#E2E7F0] hover:border-gray-300"
            >
              Cancel
            </Button>
            <Button
              onClick={onEdit}
              className="bg-gradient-to-r from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
            >
              Edit Template
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
