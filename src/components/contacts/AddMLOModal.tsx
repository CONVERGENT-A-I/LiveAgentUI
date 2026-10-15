'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { mockCompanies, mockBranches } from '@/data'
import type { MLOStatus } from '@/types'

interface AddMLOModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave?: (data: MLOFormData) => void
}

export interface MLOFormData {
  // Legal Name
  firstName: string
  middleName?: string
  lastName: string
  suffix?: string
  
  // Display Name
  preferredName?: string
  
  // NMLS & Professional
  nmlsId: string
  jobTitle: string
  mloStatus: MLOStatus
  
  // Contact Info
  businessEmail: string
  businessPhone: string
  mobilePhone?: string
  
  // Employment
  currentCompanyId?: string
  currentBranchId?: string
  primaryState?: string
}

const JOB_TITLES = [
  'Loan Officer',
  'Senior Loan Officer',
  'Branch Manager',
  'MLO',
  'Mortgage Loan Originator',
  'Loan Consultant',
  'Mortgage Advisor'
]

const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
]

export function AddMLOModal({ open, onOpenChange, onSave }: AddMLOModalProps) {
  const [formData, setFormData] = useState<MLOFormData>({
    firstName: '',
    middleName: '',
    lastName: '',
    suffix: '',
    preferredName: '',
    nmlsId: '',
    jobTitle: '',
    mloStatus: 'active',
    businessEmail: '',
    businessPhone: '',
    mobilePhone: '',
    currentCompanyId: '',
    currentBranchId: '',
    primaryState: ''
  })

  const [selectedCompany, setSelectedCompany] = useState('')
  
  // Filter branches by selected company
  const availableBranches = selectedCompany 
    ? mockBranches.filter(b => b.companyId === selectedCompany)
    : []

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!formData.firstName || !formData.lastName || !formData.nmlsId || 
        !formData.jobTitle || !formData.businessEmail || !formData.businessPhone) {
      alert('Please fill in all required fields')
      return
    }
    
    onSave?.(formData)
    onOpenChange(false)
    
    // Reset form
    setFormData({
      firstName: '',
      middleName: '',
      lastName: '',
      suffix: '',
      preferredName: '',
      nmlsId: '',
      jobTitle: '',
      mloStatus: 'active',
      businessEmail: '',
      businessPhone: '',
      mobilePhone: '',
      currentCompanyId: '',
      currentBranchId: '',
      primaryState: ''
    })
    setSelectedCompany('')
  }

  const handleCompanyChange = (companyId: string) => {
    setSelectedCompany(companyId)
    setFormData({ ...formData, currentCompanyId: companyId, currentBranchId: '' })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Add New MLO
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* NMLS ID Section */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              NMLS Information
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nmlsId">NMLS ID *</Label>
                <Input
                  id="nmlsId"
                  placeholder="1234567"
                  value={formData.nmlsId}
                  onChange={(e) => setFormData({ ...formData, nmlsId: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="mloStatus">MLO Status *</Label>
                <Select
                  value={formData.mloStatus}
                  onValueChange={(value: MLOStatus) => setFormData({ ...formData, mloStatus: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Legal Name Section */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Legal Name
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="middleName">Middle Name</Label>
                <Input
                  id="middleName"
                  placeholder="Michael"
                  value={formData.middleName}
                  onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  placeholder="Smith"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="suffix">Suffix</Label>
                <Select
                  value={formData.suffix}
                  onValueChange={(value) => setFormData({ ...formData, suffix: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="None" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Jr.">Jr.</SelectItem>
                    <SelectItem value="Sr.">Sr.</SelectItem>
                    <SelectItem value="II">II</SelectItem>
                    <SelectItem value="III">III</SelectItem>
                    <SelectItem value="IV">IV</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="preferredName">Preferred/Display Name (Optional)</Label>
              <Input
                id="preferredName"
                placeholder="e.g., Mike (if different from legal name)"
                value={formData.preferredName}
                onChange={(e) => setFormData({ ...formData, preferredName: e.target.value })}
              />
              <p className="text-xs text-gray-500 mt-1">This name will be used in the CRM interface</p>
            </div>
          </div>

          {/* Professional Info */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Professional Information
            </h3>

            <div>
              <Label htmlFor="jobTitle">Job Title *</Label>
              <Select
                value={formData.jobTitle}
                onValueChange={(value) => setFormData({ ...formData, jobTitle: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select or enter job title" />
                </SelectTrigger>
                <SelectContent>
                  {JOB_TITLES.map((title) => (
                    <SelectItem key={title} value={title}>
                      {title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="primaryState">Primary State</Label>
              <Select
                value={formData.primaryState}
                onValueChange={(value) => setFormData({ ...formData, primaryState: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select primary state" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {US_STATES.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500 mt-1">Convenience field - full licensing managed separately</p>
            </div>
          </div>

          {/* Current Employment */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Current Employment
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="currentCompany">Current Company</Label>
                <Select
                  value={selectedCompany}
                  onValueChange={handleCompanyChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select company" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {mockCompanies.map((company) => (
                      <SelectItem key={company.id} value={company.id}>
                        {company.legalName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="currentBranch">Current Branch</Label>
                <Select
                  value={formData.currentBranchId}
                  onValueChange={(value) => setFormData({ ...formData, currentBranchId: value })}
                  disabled={!selectedCompany}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={selectedCompany ? "Select branch" : "Select company first"} />
                  </SelectTrigger>
                  <SelectContent>
                    {availableBranches.map((branch) => (
                      <SelectItem key={branch.id} value={branch.id}>
                        {branch.branchName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Contact Information
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="businessEmail">Business Email *</Label>
                <Input
                  id="businessEmail"
                  type="email"
                  placeholder="john.smith@company.com"
                  value={formData.businessEmail}
                  onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="businessPhone">Business Phone *</Label>
                <Input
                  id="businessPhone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.businessPhone}
                  onChange={(e) => setFormData({ ...formData, businessPhone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="mobilePhone">Mobile Phone</Label>
              <Input
                id="mobilePhone"
                type="tel"
                placeholder="+1 (555) 987-6543"
                value={formData.mobilePhone}
                onChange={(e) => setFormData({ ...formData, mobilePhone: e.target.value })}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-2 border-[#E2E7F0] hover:border-gray-300 hover:bg-gray-50 transition-all"
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
            >
              Add MLO
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
