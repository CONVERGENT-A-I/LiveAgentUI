'use client'

import { useState } from 'react'
import { X, Plus, Trash2 } from 'lucide-react'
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
import type { CompanyType, BusinessChannel, PartnershipStatus, CompanyContactRole } from '@/types'

interface AddCompanyModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave?: (data: CompanyFormData) => void
}

export interface CompanyFormData {
  // Company Identification
  legalName: string
  dbaName?: string
  nmlsCompanyId: string
  companyType: CompanyType
  
  // Contact Info
  website?: string
  mainPhone: string
  mainEmail?: string
  
  // Address
  headquartersAddress: {
    street: string
    street2?: string
    city: string
    state: string
    zipCode: string
  }
  
  // Business Info
  businessChannels: BusinessChannel[]
  mortgageProducts?: string[]
  losSystem?: string
  crmSystem?: string
  partnershipStatus: PartnershipStatus
  
  // Company Contacts
  contacts: CompanyContactFormData[]
}

export interface CompanyContactFormData {
  id: string
  role: CompanyContactRole
  customRoleTitle?: string
  firstName: string
  lastName: string
  title: string
  email: string
  phone: string
  isPrimary: boolean
}

const COMPANY_TYPES: { value: CompanyType; label: string }[] = [
  { value: 'imb', label: 'Independent Mortgage Bank (IMB)' },
  { value: 'community_bank', label: 'Community Bank' },
  { value: 'credit_union', label: 'Credit Union' },
  { value: 'mortgage_broker', label: 'Mortgage Broker' },
  { value: 'national_bank', label: 'National Bank' },
  { value: 'savings_loan', label: 'Savings & Loan' },
  { value: 'fintech', label: 'FinTech Mortgage Lender' },
  { value: 'wholesale', label: 'Wholesale Lender' }
]

const BUSINESS_CHANNELS: { value: BusinessChannel; label: string }[] = [
  { value: 'retail', label: 'Retail' },
  { value: 'wholesale', label: 'Wholesale' },
  { value: 'correspondent', label: 'Correspondent' },
  { value: 'tpo', label: 'TPO (Third Party Origination)' }
]

const CONTACT_ROLES: { value: CompanyContactRole; label: string }[] = [
  { value: 'ceo', label: 'CEO/President' },
  { value: 'head_of_mortgage', label: 'Head of Mortgage' },
  { value: 'chief_lending_officer', label: 'Chief Lending Officer' },
  { value: 'compliance', label: 'Compliance Officer' },
  { value: 'licensing', label: 'NMLS/Licensing Contact' },
  { value: 'it_cto', label: 'IT/CIO/CTO' },
  { value: 'operations', label: 'Mortgage Operations' },
  { value: 'primary_contact', label: 'Primary Company Contact' },
  { value: 'other', label: 'Other' }
]

const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
]

export function AddCompanyModal({ open, onOpenChange, onSave }: AddCompanyModalProps) {
  const [formData, setFormData] = useState<CompanyFormData>({
    legalName: '',
    dbaName: '',
    nmlsCompanyId: '',
    companyType: 'imb',
    website: '',
    mainPhone: '',
    mainEmail: '',
    headquartersAddress: {
      street: '',
      street2: '',
      city: '',
      state: '',
      zipCode: ''
    },
    businessChannels: [],
    partnershipStatus: 'prospect',
    contacts: []
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!formData.legalName || !formData.nmlsCompanyId || !formData.mainPhone ||
        !formData.headquartersAddress.street || !formData.headquartersAddress.city ||
        !formData.headquartersAddress.state || !formData.headquartersAddress.zipCode) {
      alert('Please fill in all required fields')
      return
    }
    
    onSave?.(formData)
    onOpenChange(false)
    
    // Reset form
    setFormData({
      legalName: '',
      dbaName: '',
      nmlsCompanyId: '',
      companyType: 'imb',
      website: '',
      mainPhone: '',
      mainEmail: '',
      headquartersAddress: {
        street: '',
        street2: '',
        city: '',
        state: '',
        zipCode: ''
      },
      businessChannels: [],
      partnershipStatus: 'prospect',
      contacts: []
    })
  }

  const toggleBusinessChannel = (channel: BusinessChannel) => {
    const current = formData.businessChannels
    if (current.includes(channel)) {
      setFormData({ ...formData, businessChannels: current.filter(c => c !== channel) })
    } else {
      setFormData({ ...formData, businessChannels: [...current, channel] })
    }
  }

  const addContact = () => {
    const newContact: CompanyContactFormData = {
      id: `temp-${Date.now()}`,
      role: 'other',
      firstName: '',
      lastName: '',
      title: '',
      email: '',
      phone: '',
      isPrimary: formData.contacts.length === 0
    }
    setFormData({ ...formData, contacts: [...formData.contacts, newContact] })
  }

  const removeContact = (id: string) => {
    setFormData({ ...formData, contacts: formData.contacts.filter(c => c.id !== id) })
  }

  const updateContact = (id: string, updates: Partial<CompanyContactFormData>) => {
    setFormData({
      ...formData,
      contacts: formData.contacts.map(c => c.id === id ? { ...c, ...updates } : c)
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Add New Company
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Company Information */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Company Information
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="legalName">Legal Company Name *</Label>
                <Input
                  id="legalName"
                  placeholder="ABC Mortgage Corporation"
                  value={formData.legalName}
                  onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="dbaName">DBA / Trade Name</Label>
                <Input
                  id="dbaName"
                  placeholder="ABC Lending"
                  value={formData.dbaName}
                  onChange={(e) => setFormData({ ...formData, dbaName: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nmlsCompanyId">NMLS Company ID *</Label>
                <Input
                  id="nmlsCompanyId"
                  placeholder="123456"
                  value={formData.nmlsCompanyId}
                  onChange={(e) => setFormData({ ...formData, nmlsCompanyId: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="companyType">Company Type *</Label>
                <Select
                  value={formData.companyType}
                  onValueChange={(value: CompanyType) => setFormData({ ...formData, companyType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {COMPANY_TYPES.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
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
                <Label htmlFor="mainPhone">Main Phone *</Label>
                <Input
                  id="mainPhone"
                  type="tel"
                  placeholder="+1 (555) 100-1000"
                  value={formData.mainPhone}
                  onChange={(e) => setFormData({ ...formData, mainPhone: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="mainEmail">Main Email</Label>
                <Input
                  id="mainEmail"
                  type="email"
                  placeholder="info@company.com"
                  value={formData.mainEmail}
                  onChange={(e) => setFormData({ ...formData, mainEmail: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                type="url"
                placeholder="https://www.company.com"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </div>
          </div>

          {/* Headquarters Address */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Headquarters Address
            </h3>

            <div>
              <Label htmlFor="street">Street Address *</Label>
              <Input
                id="street"
                placeholder="1500 Main Street"
                value={formData.headquartersAddress.street}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  headquartersAddress: { ...formData.headquartersAddress, street: e.target.value }
                })}
                required
              />
            </div>

            <div>
              <Label htmlFor="street2">Suite/Floor (Optional)</Label>
              <Input
                id="street2"
                placeholder="Suite 200"
                value={formData.headquartersAddress.street2}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  headquartersAddress: { ...formData.headquartersAddress, street2: e.target.value }
                })}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  placeholder="Charlotte"
                  value={formData.headquartersAddress.city}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    headquartersAddress: { ...formData.headquartersAddress, city: e.target.value }
                  })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="state">State *</Label>
                <Select
                  value={formData.headquartersAddress.state}
                  onValueChange={(value) => setFormData({ 
                    ...formData, 
                    headquartersAddress: { ...formData.headquartersAddress, state: value }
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
                  value={formData.headquartersAddress.zipCode}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    headquartersAddress: { ...formData.headquartersAddress, zipCode: e.target.value }
                  })}
                  required
                />
              </div>
            </div>
          </div>

          {/* Business Information */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Business Information
            </h3>

            <div>
              <Label>Business Channels</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {BUSINESS_CHANNELS.map(channel => (
                  <button
                    key={channel.value}
                    type="button"
                    onClick={() => toggleBusinessChannel(channel.value)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                      formData.businessChannels.includes(channel.value)
                        ? 'bg-[#001A5B] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {channel.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="losSystem">LOS System</Label>
                <Input
                  id="losSystem"
                  placeholder="e.g., Encompass, Calyx Point"
                  value={formData.losSystem}
                  onChange={(e) => setFormData({ ...formData, losSystem: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="crmSystem">CRM System</Label>
                <Input
                  id="crmSystem"
                  placeholder="e.g., Salesforce, HubSpot"
                  value={formData.crmSystem}
                  onChange={(e) => setFormData({ ...formData, crmSystem: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="partnershipStatus">Partnership Status</Label>
              <Select
                value={formData.partnershipStatus}
                onValueChange={(value: PartnershipStatus) => setFormData({ ...formData, partnershipStatus: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="prospect">Prospect</SelectItem>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="pilot">Pilot</SelectItem>
                  <SelectItem value="customer">Customer</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Company Contacts */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-[#001A5B] flex items-center">
                <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                Company Contacts ({formData.contacts.length})
              </h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addContact}
                className="text-[#001A5B]"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Contact
              </Button>
            </div>

            {formData.contacts.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">
                No contacts added yet. Click "Add Contact" to add company contacts.
              </p>
            ) : (
              <div className="space-y-4">
                {formData.contacts.map((contact, index) => (
                  <div key={contact.id} className="p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-gray-700">Contact #{index + 1}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeContact(contact.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-xs">Role</Label>
                        <Select
                          value={contact.role}
                          onValueChange={(value: CompanyContactRole) => updateContact(contact.id, { role: value })}
                        >
                          <SelectTrigger className="h-9">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {CONTACT_ROLES.map(role => (
                              <SelectItem key={role.value} value={role.value}>
                                {role.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-xs">Title</Label>
                        <Input
                          className="h-9"
                          placeholder="VP of Sales"
                          value={contact.title}
                          onChange={(e) => updateContact(contact.id, { title: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className="text-xs">First Name</Label>
                        <Input
                          className="h-9"
                          placeholder="John"
                          value={contact.firstName}
                          onChange={(e) => updateContact(contact.id, { firstName: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Last Name</Label>
                        <Input
                          className="h-9"
                          placeholder="Smith"
                          value={contact.lastName}
                          onChange={(e) => updateContact(contact.id, { lastName: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Email</Label>
                        <Input
                          className="h-9"
                          type="email"
                          placeholder="john@company.com"
                          value={contact.email}
                          onChange={(e) => updateContact(contact.id, { email: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Phone</Label>
                        <Input
                          className="h-9"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={contact.phone}
                          onChange={(e) => updateContact(contact.id, { phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="mt-2">
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={contact.isPrimary}
                          onChange={(e) => updateContact(contact.id, { isPrimary: e.target.checked })}
                          className="rounded"
                        />
                        <span className="text-gray-700">Set as primary contact</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            )}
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
              Add Company
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
