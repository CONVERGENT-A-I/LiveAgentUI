'use client'

import { useState } from 'react'
import { Building2, Users, MapPin, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { AddMLOModal } from './contacts/AddMLOModal'
import { AddCompanyModal } from './contacts/AddCompanyModal'
import { AddBranchModal } from './contacts/AddBranchModal'

type ContactType = 'mlo' | 'company' | 'branch' | 'internal'

interface AddContactModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddContactModal({ open, onOpenChange }: AddContactModalProps) {
  const [selectedType, setSelectedType] = useState<ContactType | null>(null)
  const [showMLOModal, setShowMLOModal] = useState(false)
  const [showCompanyModal, setShowCompanyModal] = useState(false)
  const [showBranchModal, setShowBranchModal] = useState(false)

  const handleTypeSelect = (type: ContactType) => {
    setSelectedType(type)
    onOpenChange(false) // Close the type selector
    
    // Open the appropriate modal
    if (type === 'mlo') {
      setShowMLOModal(true)
    } else if (type === 'company') {
      setShowCompanyModal(true)
    } else if (type === 'branch') {
      setShowBranchModal(true)
    } else if (type === 'internal') {
      // TODO: Open internal staff modal when implemented
      console.log('Internal staff modal - to be implemented')
    }
  }

  const contactTypes = [
    {
      type: 'mlo' as ContactType,
      icon: User,
      title: 'MLO',
      description: 'Add a Mortgage Loan Originator',
      color: 'from-blue-500 to-blue-600'
    },
    {
      type: 'company' as ContactType,
      icon: Building2,
      title: 'Company',
      description: 'Add a mortgage company or lender',
      color: 'from-purple-500 to-purple-600'
    },
    {
      type: 'branch' as ContactType,
      icon: MapPin,
      title: 'Branch',
      description: 'Add a company branch location',
      color: 'from-green-500 to-green-600'
    },
    {
      type: 'internal' as ContactType,
      icon: Users,
      title: 'Internal Staff',
      description: 'Add an internal team member',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  return (
    <>
      {/* Type Selector Modal */}
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-3xl border border-[#E2E7F0] shadow-lg">
          <DialogHeader className="border-b border-gray-100 pb-4">
            <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
              Add New Contact
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-2">
              Choose the type of contact you want to add
            </p>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-6">
            {contactTypes.map(({ type, icon: Icon, title, description, color }) => (
              <button
                key={type}
                onClick={() => handleTypeSelect(type)}
                className="group p-6 bg-white border-2 border-gray-200 rounded-lg hover:border-[#001A5B] hover:shadow-lg transition-all duration-200 text-left"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg mb-1 group-hover:text-[#001A5B] transition-colors">
                      {title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-end pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-2 border-[#E2E7F0] hover:border-gray-300 hover:bg-gray-50 transition-all"
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Specific Modals */}
      <AddMLOModal
        open={showMLOModal}
        onOpenChange={setShowMLOModal}
        onSave={(data) => {
          console.log('MLO data:', data)
          setShowMLOModal(false)
        }}
      />
      
      <AddCompanyModal
        open={showCompanyModal}
        onOpenChange={setShowCompanyModal}
        onSave={(data) => {
          console.log('Company data:', data)
          setShowCompanyModal(false)
        }}
      />
      
      <AddBranchModal
        open={showBranchModal}
        onOpenChange={setShowBranchModal}
        onSave={(data) => {
          console.log('Branch data:', data)
          setShowBranchModal(false)
        }}
      />
    </>
  )
}
