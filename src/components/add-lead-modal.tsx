'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

interface AddLeadModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave?: (lead: LeadFormData) => void
}

export interface LeadFormData {
  name: string
  email: string
  phone: string
  company: string
  status: 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Negotiation'
  source: string
  budget: string
  notes: string
}

export function AddLeadModal({ open, onOpenChange, onSave }: AddLeadModalProps) {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'New',
    source: '',
    budget: '',
    notes: ''
  })

  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormData, string>>>({})

  const validateForm = () => {
    const newErrors: Partial<Record<keyof LeadFormData, string>> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      onSave?.(formData)
      handleClose()
    }
  }

  const handleClose = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      status: 'New',
      source: '',
      budget: '',
      notes: ''
    })
    setErrors({})
    onOpenChange(false)
  }

  const handleChange = (field: keyof LeadFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Add New Lead
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Personal Information */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="text-sm font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Personal Information
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="John Smith"
                  className={`mt-1.5 ${errors.name ? 'border-red-500' : 'border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent'}`}
                />
                {errors.name && (
                  <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.name}</p>
                )}
              </div>

              <div>
                <Label htmlFor="company" className="text-sm font-medium text-gray-700">Company</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  placeholder="Acme Corp"
                  className="mt-1.5 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="john.smith@example.com"
                  className={`mt-1.5 ${errors.email ? 'border-red-500' : 'border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent'}`}
                />
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.email}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className={`mt-1.5 ${errors.phone ? 'border-red-500' : 'border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent'}`}
                />
                {errors.phone && (
                  <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.phone}</p>
                )}
              </div>
            </div>
          </div>

          {/* Lead Information */}
          <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
            <h3 className="text-sm font-semibold text-[#001A5B] flex items-center">
              <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
              Lead Information
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="status" className="text-sm font-medium text-gray-700">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => handleChange('status', value as LeadFormData['status'])}
                >
                  <SelectTrigger className="mt-1.5 border-[#E2E7F0]">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="Contacted">Contacted</SelectItem>
                    <SelectItem value="Qualified">Qualified</SelectItem>
                    <SelectItem value="Proposal">Proposal</SelectItem>
                    <SelectItem value="Negotiation">Negotiation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="source" className="text-sm font-medium text-gray-700">Lead Source</Label>
                <Select
                  value={formData.source}
                  onValueChange={(value) => handleChange('source', value)}
                >
                  <SelectTrigger className="mt-1.5 border-[#E2E7F0]">
                    <SelectValue placeholder="Select source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Website">Website</SelectItem>
                    <SelectItem value="Referral">Referral</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="Cold Call">Cold Call</SelectItem>
                    <SelectItem value="Trade Show">Trade Show</SelectItem>
                    <SelectItem value="Advertisement">Advertisement</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="budget" className="text-sm font-medium text-gray-700">Estimated Budget</Label>
              <Input
                id="budget"
                value={formData.budget}
                onChange={(e) => handleChange('budget', e.target.value)}
                placeholder="$50,000"
                className="mt-1.5 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
              />
            </div>

            <div>
              <Label htmlFor="notes" className="text-sm font-medium text-gray-700">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                placeholder="Add any additional notes about this lead..."
                rows={4}
                className="mt-1.5 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="border-[#E2E7F0] hover:border-gray-300"
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              className="bg-gradient-to-r from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
            >
              Add Lead
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
