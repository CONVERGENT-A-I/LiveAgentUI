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
import { mockCompanies, mockMLOs, getMLODisplayName } from '@/data'

interface AddBranchModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave?: (data: BranchFormData) => void
}

export interface BranchFormData {
  // Branch Identification
  branchName: string
  nmlsBranchId: string
  companyId: string
  
  // Address
  address: {
    street: string
    street2?: string
    city: string
    state: string
    zipCode: string
  }
  
  // Contact Info
  phone: string
  email?: string
  
  // Management
  branchManagerId?: string
  
  // Business Info
  isHeadquarters?: boolean
}

const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
]

export function AddBranchModal({ open, onOpenChange, onSave }: AddBranchModalProps) {
  const [formData, setFormData] = useState<BranchFormData>({
    branchName: '',
    nmlsBranchId: '',
    companyId: '',
    address: {
      street: '',
      street2: '',
      city: '',
      state: '',
      zipCode: ''
    },
    phone: '',
    email: '',
    branchManagerId: '',
    isHeadquarters: false
  })

  const [selectedCompany, setSelectedCompany] = useState('')

  // Filter MLOs by selected company for branch manager selection
  const availableManagers = selectedCompany 
    ? mockMLOs.filter(mlo => mlo.currentCompanyId === selectedCompany)
    : []

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!formData.branchName || !formData.nmlsBranchId || !formData.companyId ||
        !formData.address.street || !formData.address.city || 
        !formData.address.state || !formData.address.zipCode || !formData.phone) {
      alert('Please fill in all required fields')
      return
    }
    
    onSave?.(formData)
    onOpenChange(false)
    
    // Reset form
    setFormData({
      branchName: '',
      nmlsBranchId: '',
      companyId: '',
      address: {
        street: '',
        street2: '',
        city: '',
        state: '',
        zipCode: ''
      },
      phone: '',
      email: '',
      branchManagerId: '',
      isHeadquarters: false
    })
    setSelectedCompany('')
  }

  const handleCompanyChange = (companyId: string) => {
    setSelectedCompany(companyId)
    setFormData({ ...formData, companyId, branchManagerId: '' })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Add New Branch
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Branch Identification */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Branch Information
            </h3>

            <div>
              <Label htmlFor="companyId">Parent Company *</Label>
              <Select
                value={selectedCompany}
                onValueChange={handleCompanyChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select parent company" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {mockCompanies.map((company) => (
                    <SelectItem key={company.id} value={company.id}>
                      {company.legalName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500 mt-1">
                Select the company this branch belongs to
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="branchName">Branch Name *</Label>
                <Input
                  id="branchName"
                  placeholder="Downtown Charlotte Branch"
                  value={formData.branchName}
                  onChange={(e) => setFormData({ ...formData, branchName: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="nmlsBranchId">NMLS Branch ID *</Label>
                <Input
                  id="nmlsBranchId"
                  placeholder="1234567"
                  value={formData.nmlsBranchId}
                  onChange={(e) => setFormData({ ...formData, nmlsBranchId: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={formData.isHeadquarters}
                  onChange={(e) => setFormData({ ...formData, isHeadquarters: e.target.checked })}
                  className="rounded"
                />
                <span className="text-gray-700">This is the company headquarters</span>
              </label>
            </div>
          </div>

          {/* Branch Address */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Branch Address
            </h3>

            <div>
              <Label htmlFor="street">Street Address *</Label>
              <Input
                id="street"
                placeholder="123 Main Street"
                value={formData.address.street}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  address: { ...formData.address, street: e.target.value }
                })}
                required
              />
            </div>

            <div>
              <Label htmlFor="street2">Suite/Floor (Optional)</Label>
              <Input
                id="street2"
                placeholder="Suite 100"
                value={formData.address.street2}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  address: { ...formData.address, street2: e.target.value }
                })}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  placeholder="Charlotte"
                  value={formData.address.city}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    address: { ...formData.address, city: e.target.value }
                  })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="state">State *</Label>
                <Select
                  value={formData.address.state}
                  onValueChange={(value) => setFormData({ 
                    ...formData, 
                    address: { ...formData.address, state: value }
                  })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {US_STATES.map(state => (
                      <SelectItem key={state} value={state}>{state}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="zipCode">ZIP Code *</Label>
                <Input
                  id="zipCode"
                  placeholder="28202"
                  value={formData.address.zipCode}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    address: { ...formData.address, zipCode: e.target.value }
                  })}
                  required
                />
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
                <Label htmlFor="phone">Branch Phone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Branch Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="charlotte@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Management */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Branch Management
            </h3>

            <div>
              <Label htmlFor="branchManagerId">Branch Manager</Label>
              <Select
                value={formData.branchManagerId}
                onValueChange={(value) => setFormData({ ...formData, branchManagerId: value })}
                disabled={!selectedCompany}
              >
                <SelectTrigger>
                  <SelectValue placeholder={selectedCompany ? "Select branch manager" : "Select parent company first"} />
                </SelectTrigger>
                <SelectContent className="max-h-[300px]">
                  {availableManagers.map((mlo) => (
                    <SelectItem key={mlo.id} value={mlo.id}>
                      {getMLODisplayName(mlo)} (NMLS: {mlo.nmlsId})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500 mt-1">
                {selectedCompany 
                  ? "Only MLOs currently employed at this company are shown"
                  : "Select a parent company to see available managers"
                }
              </p>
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
              Add Branch
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
