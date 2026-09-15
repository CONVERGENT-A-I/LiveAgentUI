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

interface AddTaskModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave?: (task: TaskFormData) => void
}

export interface TaskFormData {
  title: string
  address: string
  ulad: string
  loanNumber: string
  assignee: string
  status: string
  applicationInitiatedDate: string
  forecastingClosingDate: string
  notes: string
}

const assignees = [
  'Mike Males',
  'Berry Halmark',
  'Amy Thompson',
  'John Smith',
  'Sarah Johnson'
]

const statuses = [
  'Application Initiated',
  'Sent to Processing',
  'Submitted to Underwriting',
  'Approved',
  'Resubmitted',
  'Completed'
]

export function AddTaskModal({ open, onOpenChange, onSave }: AddTaskModalProps) {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    address: '',
    ulad: '',
    loanNumber: '',
    assignee: '',
    status: 'Application Initiated',
    applicationInitiatedDate: '',
    forecastingClosingDate: '',
    notes: ''
  })

  const [errors, setErrors] = useState<Partial<Record<keyof TaskFormData, string>>>({})

  const validateForm = () => {
    const newErrors: Partial<Record<keyof TaskFormData, string>> = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }

    if (!formData.loanNumber.trim()) {
      newErrors.loanNumber = 'Loan number is required'
    }

    if (!formData.assignee) {
      newErrors.assignee = 'Assignee is required'
    }

    if (!formData.applicationInitiatedDate) {
      newErrors.applicationInitiatedDate = 'Application date is required'
    }

    if (!formData.forecastingClosingDate) {
      newErrors.forecastingClosingDate = 'Closing date is required'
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
      title: '',
      address: '',
      ulad: '',
      loanNumber: '',
      assignee: '',
      status: 'Application Initiated',
      applicationInitiatedDate: '',
      forecastingClosingDate: '',
      notes: ''
    })
    setErrors({})
    onOpenChange(false)
  }

  const handleChange = (field: keyof TaskFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Task</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-700">Basic Information</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="Enter borrower name or task title"
                  className={errors.title ? 'border-red-500' : ''}
                />
                {errors.title && (
                  <p className="text-xs text-red-500 mt-1">{errors.title}</p>
                )}
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="Property address"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="loanNumber">Loan Number *</Label>
                <Input
                  id="loanNumber"
                  value={formData.loanNumber}
                  onChange={(e) => handleChange('loanNumber', e.target.value)}
                  placeholder="Enter loan number"
                  className={errors.loanNumber ? 'border-red-500' : ''}
                />
                {errors.loanNumber && (
                  <p className="text-xs text-red-500 mt-1">{errors.loanNumber}</p>
                )}
              </div>

              <div>
                <Label htmlFor="ulad">ULAD</Label>
                <Input
                  id="ulad"
                  value={formData.ulad}
                  onChange={(e) => handleChange('ulad', e.target.value)}
                  placeholder="Enter ULAD"
                />
              </div>
            </div>
          </div>

          {/* Assignment & Status */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-700">Assignment & Status</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="assignee">Assignee *</Label>
                <Select
                  value={formData.assignee}
                  onValueChange={(value) => handleChange('assignee', value)}
                >
                  <SelectTrigger className={errors.assignee ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select assignee" />
                  </SelectTrigger>
                  <SelectContent>
                    {assignees.map((assignee) => (
                      <SelectItem key={assignee} value={assignee}>
                        {assignee}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.assignee && (
                  <p className="text-xs text-red-500 mt-1">{errors.assignee}</p>
                )}
              </div>

              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => handleChange('status', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-700">Important Dates</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="applicationDate">Application Initiated Date *</Label>
                <Input
                  id="applicationDate"
                  type="date"
                  value={formData.applicationInitiatedDate}
                  onChange={(e) => handleChange('applicationInitiatedDate', e.target.value)}
                  className={errors.applicationInitiatedDate ? 'border-red-500' : ''}
                />
                {errors.applicationInitiatedDate && (
                  <p className="text-xs text-red-500 mt-1">{errors.applicationInitiatedDate}</p>
                )}
              </div>

              <div>
                <Label htmlFor="closingDate">Forecasting Closing Date *</Label>
                <Input
                  id="closingDate"
                  type="date"
                  value={formData.forecastingClosingDate}
                  onChange={(e) => handleChange('forecastingClosingDate', e.target.value)}
                  className={errors.forecastingClosingDate ? 'border-red-500' : ''}
                />
                {errors.forecastingClosingDate && (
                  <p className="text-xs text-red-500 mt-1">{errors.forecastingClosingDate}</p>
                )}
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              placeholder="Add any additional notes about this task..."
              rows={4}
            />
          </div>

          {/* Footer */}
          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Task
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
