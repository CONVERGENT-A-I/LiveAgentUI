'use client'

import { useState } from 'react'
import { X, AlertCircle } from 'lucide-react'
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
import type { LicenseStatus, IndustryType } from '@/types'

interface AddStateLicenseModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave?: (data: StateLicenseFormData) => void
  licenseType: 'mlo' | 'company' // To determine which entity type
  entityId?: string // ID of the MLO or Company
  entityName?: string // Display name for context
}

export interface StateLicenseFormData {
  // Core License Info
  state: string
  licenseNumber: string
  licenseType: IndustryType
  licenseStatus: LicenseStatus
  
  // Dates
  issueDate: string
  expirationDate: string
  renewalDate?: string
  
  // Verification
  nmlsVerified: boolean
  lastVerificationDate?: string
  
  // Notes
  notes?: string
}

const US_STATES = [
  { code: 'AL', name: 'Alabama' },
  { code: 'AK', name: 'Alaska' },
  { code: 'AZ', name: 'Arizona' },
  { code: 'AR', name: 'Arkansas' },
  { code: 'CA', name: 'California' },
  { code: 'CO', name: 'Colorado' },
  { code: 'CT', name: 'Connecticut' },
  { code: 'DE', name: 'Delaware' },
  { code: 'FL', name: 'Florida' },
  { code: 'GA', name: 'Georgia' },
  { code: 'HI', name: 'Hawaii' },
  { code: 'ID', name: 'Idaho' },
  { code: 'IL', name: 'Illinois' },
  { code: 'IN', name: 'Indiana' },
  { code: 'IA', name: 'Iowa' },
  { code: 'KS', name: 'Kansas' },
  { code: 'KY', name: 'Kentucky' },
  { code: 'LA', name: 'Louisiana' },
  { code: 'ME', name: 'Maine' },
  { code: 'MD', name: 'Maryland' },
  { code: 'MA', name: 'Massachusetts' },
  { code: 'MI', name: 'Michigan' },
  { code: 'MN', name: 'Minnesota' },
  { code: 'MS', name: 'Mississippi' },
  { code: 'MO', name: 'Missouri' },
  { code: 'MT', name: 'Montana' },
  { code: 'NE', name: 'Nebraska' },
  { code: 'NV', name: 'Nevada' },
  { code: 'NH', name: 'New Hampshire' },
  { code: 'NJ', name: 'New Jersey' },
  { code: 'NM', name: 'New Mexico' },
  { code: 'NY', name: 'New York' },
  { code: 'NC', name: 'North Carolina' },
  { code: 'ND', name: 'North Dakota' },
  { code: 'OH', name: 'Ohio' },
  { code: 'OK', name: 'Oklahoma' },
  { code: 'OR', name: 'Oregon' },
  { code: 'PA', name: 'Pennsylvania' },
  { code: 'RI', name: 'Rhode Island' },
  { code: 'SC', name: 'South Carolina' },
  { code: 'SD', name: 'South Dakota' },
  { code: 'TN', name: 'Tennessee' },
  { code: 'TX', name: 'Texas' },
  { code: 'UT', name: 'Utah' },
  { code: 'VT', name: 'Vermont' },
  { code: 'VA', name: 'Virginia' },
  { code: 'WA', name: 'Washington' },
  { code: 'WV', name: 'West Virginia' },
  { code: 'WI', name: 'Wisconsin' },
  { code: 'WY', name: 'Wyoming' }
]

const LICENSE_STATUSES: { value: LicenseStatus; label: string; description: string }[] = [
  { value: 'approved', label: 'Approved', description: 'License is active and in good standing' },
  { value: 'pending', label: 'Pending', description: 'Application submitted, awaiting approval' },
  { value: 'expired', label: 'Expired', description: 'License has expired' },
  { value: 'suspended', label: 'Suspended', description: 'License is temporarily suspended' },
  { value: 'revoked', label: 'Revoked', description: 'License has been permanently revoked' },
  { value: 'denied', label: 'Denied', description: 'Application was denied' }
]

export function AddStateLicenseModal({ 
  open, 
  onOpenChange, 
  onSave, 
  licenseType,
  entityId,
  entityName 
}: AddStateLicenseModalProps) {
  const [formData, setFormData] = useState<StateLicenseFormData>({
    state: '',
    licenseNumber: '',
    licenseType: 'mortgage',
    licenseStatus: 'approved',
    issueDate: '',
    expirationDate: '',
    renewalDate: '',
    nmlsVerified: false,
    lastVerificationDate: '',
    notes: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!formData.state || !formData.licenseNumber || !formData.issueDate || !formData.expirationDate) {
      alert('Please fill in all required fields')
      return
    }

    // Date validation
    const issueDate = new Date(formData.issueDate)
    const expirationDate = new Date(formData.expirationDate)
    
    if (expirationDate <= issueDate) {
      alert('Expiration date must be after issue date')
      return
    }
    
    onSave?.(formData)
    onOpenChange(false)
    
    // Reset form
    setFormData({
      state: '',
      licenseNumber: '',
      licenseType: 'mortgage',
      licenseStatus: 'approved',
      issueDate: '',
      expirationDate: '',
      renewalDate: '',
      nmlsVerified: false,
      lastVerificationDate: '',
      notes: ''
    })
  }

  const handleVerifyNow = () => {
    const today = new Date().toISOString().split('T')[0]
    setFormData({ 
      ...formData, 
      nmlsVerified: true,
      lastVerificationDate: today
    })
  }

  const isExpiringSoon = () => {
    if (!formData.expirationDate) return false
    const expDate = new Date(formData.expirationDate)
    const today = new Date()
    const daysUntilExpiration = Math.floor((expDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysUntilExpiration <= 90 && daysUntilExpiration > 0
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Add State License
          </DialogTitle>
          {entityName && (
            <p className="text-sm text-gray-600 mt-2">
              Adding license for: <span className="font-medium">{entityName}</span>
            </p>
          )}
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* License Information */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              License Information
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="state">State *</Label>
                <Select
                  value={formData.state}
                  onValueChange={(value) => setFormData({ ...formData, state: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {US_STATES.map(state => (
                      <SelectItem key={state.code} value={state.code}>
                        {state.name} ({state.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="licenseNumber">License Number *</Label>
                <Input
                  id="licenseNumber"
                  placeholder="ABC123456"
                  value={formData.licenseNumber}
                  onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="licenseStatus">License Status *</Label>
              <Select
                value={formData.licenseStatus}
                onValueChange={(value: LicenseStatus) => setFormData({ ...formData, licenseStatus: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LICENSE_STATUSES.map(status => (
                    <SelectItem key={status.value} value={status.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{status.label}</span>
                        <span className="text-xs text-gray-500">{status.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Dates */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Important Dates
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="issueDate">Issue Date *</Label>
                <Input
                  id="issueDate"
                  type="date"
                  value={formData.issueDate}
                  onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="expirationDate">Expiration Date *</Label>
                <Input
                  id="expirationDate"
                  type="date"
                  value={formData.expirationDate}
                  onChange={(e) => setFormData({ ...formData, expirationDate: e.target.value })}
                  required
                />
              </div>
            </div>

            {isExpiringSoon() && (
              <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-md">
                <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-amber-900">License Expiring Soon</p>
                  <p className="text-amber-700 mt-1">
                    This license will expire within 90 days. Consider setting up a renewal reminder.
                  </p>
                </div>
              </div>
            )}

            <div>
              <Label htmlFor="renewalDate">Next Renewal Date</Label>
              <Input
                id="renewalDate"
                type="date"
                value={formData.renewalDate}
                onChange={(e) => setFormData({ ...formData, renewalDate: e.target.value })}
              />
              <p className="text-xs text-gray-500 mt-1">
                Optional: Set when the license renewal process should begin
              </p>
            </div>
          </div>

          {/* NMLS Verification */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              NMLS Verification
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.nmlsVerified}
                      onChange={(e) => setFormData({ ...formData, nmlsVerified: e.target.checked })}
                      className="rounded"
                    />
                    <span>Verified against NMLS database</span>
                  </Label>
                  <p className="text-xs text-gray-500 mt-1 ml-6">
                    Check if this license has been verified in the NMLS system
                  </p>
                </div>
                {!formData.nmlsVerified && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleVerifyNow}
                    className="text-[#001A5B]"
                  >
                    Verify Now
                  </Button>
                )}
              </div>

              {formData.nmlsVerified && (
                <div>
                  <Label htmlFor="lastVerificationDate">Last Verification Date</Label>
                  <Input
                    id="lastVerificationDate"
                    type="date"
                    value={formData.lastVerificationDate}
                    onChange={(e) => setFormData({ ...formData, lastVerificationDate: e.target.value })}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Additional Notes */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Additional Notes
            </h3>

            <div>
              <Label htmlFor="notes">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#001A5B] focus:border-transparent resize-none"
                placeholder="Add any additional notes about this license (restrictions, conditions, etc.)"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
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
              Add License
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
