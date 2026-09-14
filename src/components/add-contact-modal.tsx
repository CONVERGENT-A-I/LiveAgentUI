'use client'

import { useState } from 'react'
import { X, Plus } from 'lucide-react'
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

type ContactType = 'Internal' | 'External' | 'Notary'

interface AddContactModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
  'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
  'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
  'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming'
]

const JOB_TITLES = [
  'Branch Manager',
  'Marketing Officer',
  'Sales Manager',
  'Operations Manager',
  'Area Manager',
  'Field Officer',
]

export function AddContactModal({ open, onOpenChange }: AddContactModalProps) {
  const [contactType, setContactType] = useState<ContactType>('Internal')
  const [showSipAddress, setShowSipAddress] = useState(false)
  const [showAddNewTitle, setShowAddNewTitle] = useState(false)
  const [showAddNewDepartment, setShowAddNewDepartment] = useState(false)
  const [showAddNewBranch, setShowAddNewBranch] = useState(false)
  const [customTitle, setCustomTitle] = useState('')
  const [customDepartment, setCustomDepartment] = useState('')
  const [customBranch, setCustomBranch] = useState({ name: '', location: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted')
    onOpenChange(false)
  }

  const resetCustomInputs = () => {
    setShowAddNewTitle(false)
    setShowAddNewDepartment(false)
    setShowAddNewBranch(false)
    setCustomTitle('')
    setCustomDepartment('')
    setCustomBranch({ name: '', location: '' })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Contact</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Contact Type Tabs */}
          <div>
            <Label className="text-sm text-gray-600 mb-2 block">Contact type</Label>
            <div className="grid grid-cols-3 gap-2">
              {(['Internal', 'External', 'Notary'] as ContactType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setContactType(type)
                    resetCustomInputs()
                  }}
                  className={`py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    contactType === type
                      ? 'bg-blue-50 text-blue-700 border-2 border-blue-600'
                      : 'bg-gray-50 text-gray-700 border-2 border-transparent hover:bg-gray-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Personal Info Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Personal Info</h3>

            {contactType === 'Internal' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full name *</Label>
                    <Input
                      id="fullName"
                      placeholder="Enter full name here"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="title">Title *</Label>
                    {showAddNewTitle ? (
                      <div className="space-y-2">
                        <Input
                          value={customTitle}
                          onChange={(e) => setCustomTitle(e.target.value)}
                          placeholder="Enter new title"
                          autoFocus
                        />
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => {
                              // Add the custom title to your list
                              console.log('Add title:', customTitle)
                              setShowAddNewTitle(false)
                              setCustomTitle('')
                            }}
                          >
                            Add
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setShowAddNewTitle(false)
                              setCustomTitle('')
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Select onValueChange={(value) => {
                        if (value === 'add-new') {
                          setShowAddNewTitle(true)
                        }
                      }}>
                        <SelectTrigger>
                          <SelectValue placeholder="Enter or choose" />
                        </SelectTrigger>
                        <SelectContent>
                          {JOB_TITLES.map((title) => (
                            <SelectItem key={title} value={title.toLowerCase()}>
                              {title}
                            </SelectItem>
                          ))}
                          <SelectItem value="add-new" className="text-blue-600 font-medium">
                            + Add New Title
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="department">Department *</Label>
                    {showAddNewDepartment ? (
                      <div className="space-y-2">
                        <Input
                          value={customDepartment}
                          onChange={(e) => setCustomDepartment(e.target.value)}
                          placeholder="Enter new department"
                          autoFocus
                        />
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => {
                              console.log('Add department:', customDepartment)
                              setShowAddNewDepartment(false)
                              setCustomDepartment('')
                            }}
                          >
                            Add
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setShowAddNewDepartment(false)
                              setCustomDepartment('')
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Select onValueChange={(value) => {
                        if (value === 'add-new') {
                          setShowAddNewDepartment(true)
                        }
                      }}>
                        <SelectTrigger>
                          <SelectValue placeholder="Enter or choose" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sales">Sales</SelectItem>
                          <SelectItem value="marketing">Marketing</SelectItem>
                          <SelectItem value="operations">Operations</SelectItem>
                          <SelectItem value="hr">Human Resources</SelectItem>
                          <SelectItem value="add-new" className="text-blue-600 font-medium">
                            + Add New Department
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="branch">Branch *</Label>
                    {showAddNewBranch ? (
                      <div className="space-y-2">
                        <Input
                          value={customBranch.name}
                          onChange={(e) => setCustomBranch({ ...customBranch, name: e.target.value })}
                          placeholder="Branch name"
                          autoFocus
                        />
                        <Input
                          value={customBranch.location}
                          onChange={(e) => setCustomBranch({ ...customBranch, location: e.target.value })}
                          placeholder="Branch location"
                        />
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => {
                              console.log('Add branch:', customBranch)
                              setShowAddNewBranch(false)
                              setCustomBranch({ name: '', location: '' })
                            }}
                          >
                            Add
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setShowAddNewBranch(false)
                              setCustomBranch({ name: '', location: '' })
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Select onValueChange={(value) => {
                        if (value === 'add-new') {
                          setShowAddNewBranch(true)
                        }
                      }}>
                        <SelectTrigger>
                          <SelectValue placeholder="Enter or choose" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="branch-a">Branch Title A</SelectItem>
                          <SelectItem value="branch-b">Branch Title B</SelectItem>
                          <SelectItem value="add-new" className="text-blue-600 font-medium">
                            + Add New Branch
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </div>
              </>
            )}

            {contactType === 'External' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      placeholder="Enter full name here"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="title">Title *</Label>
                    {showAddNewTitle ? (
                      <div className="space-y-2">
                        <Input
                          value={customTitle}
                          onChange={(e) => setCustomTitle(e.target.value)}
                          placeholder="Enter new title"
                          autoFocus
                        />
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => {
                              console.log('Add title:', customTitle)
                              setShowAddNewTitle(false)
                              setCustomTitle('')
                            }}
                          >
                            Add
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setShowAddNewTitle(false)
                              setCustomTitle('')
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Select onValueChange={(value) => {
                        if (value === 'add-new') {
                          setShowAddNewTitle(true)
                        }
                      }}>
                        <SelectTrigger>
                          <SelectValue placeholder="Enter or choose" />
                        </SelectTrigger>
                        <SelectContent>
                          {JOB_TITLES.map((title) => (
                            <SelectItem key={title} value={title.toLowerCase()}>
                              {title}
                            </SelectItem>
                          ))}
                          <SelectItem value="add-new" className="text-blue-600 font-medium">
                            + Add New Title
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="department">Department *</Label>
                    {showAddNewDepartment ? (
                      <div className="space-y-2">
                        <Input
                          value={customDepartment}
                          onChange={(e) => setCustomDepartment(e.target.value)}
                          placeholder="Enter new department"
                          autoFocus
                        />
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => {
                              console.log('Add department:', customDepartment)
                              setShowAddNewDepartment(false)
                              setCustomDepartment('')
                            }}
                          >
                            Add
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setShowAddNewDepartment(false)
                              setCustomDepartment('')
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Select onValueChange={(value) => {
                        if (value === 'add-new') {
                          setShowAddNewDepartment(true)
                        }
                      }}>
                        <SelectTrigger>
                          <SelectValue placeholder="Enter or choose" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sales">Sales</SelectItem>
                          <SelectItem value="marketing">Marketing</SelectItem>
                          <SelectItem value="operations">Operations</SelectItem>
                          <SelectItem value="add-new" className="text-blue-600 font-medium">
                            + Add New Department
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="companyName">Company Name *</Label>
                    <Input
                      id="companyName"
                      placeholder="Enter company name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyWebsite">Company Web Address *</Label>
                    <Input
                      id="companyWebsite"
                      placeholder="Enter link"
                      type="url"
                    />
                  </div>
                </div>
              </>
            )}

            {contactType === 'Notary' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="notaryTitle">Notary Title *</Label>
                    <Input
                      id="notaryTitle"
                      placeholder="Enter notary title"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="notaryJurisdiction">Notary Jurisdiction *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Enter or choose" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        {US_STATES.map((state) => (
                          <SelectItem key={state} value={state.toLowerCase()}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="licenseNumber">Notary License Number *</Label>
                    <Input
                      id="licenseNumber"
                      placeholder="Enter notary license number"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="expiryDate">Notary License Expiry Date *</Label>
                    <Input
                      id="expiryDate"
                      type="date"
                      placeholder="Choose date"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="seal">Seal *</Label>
                  <Input
                    id="seal"
                    placeholder="Enter seal value"
                  />
                </div>
              </>
            )}
          </div>

          {/* Contact Info Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Contact Info</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="officePhone">Office Phone *</Label>
                <div className="flex gap-2">
                  <Select defaultValue="us">
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">🇺🇸 US +1</SelectItem>
                      <SelectItem value="uk">🇬🇧 UK +44</SelectItem>
                      <SelectItem value="ca">🇨🇦 CA +1</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    id="officePhone"
                    placeholder="XXX XXX XXXX"
                    className="flex-1"
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="extension">Extension (Optional)</Label>
                <Input
                  id="extension"
                  placeholder="Enter extension here"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="personalPhone">Personal Phone *</Label>
                <div className="flex gap-2">
                  <Select defaultValue="us">
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">🇺🇸 US +1</SelectItem>
                      <SelectItem value="uk">🇬🇧 UK +44</SelectItem>
                      <SelectItem value="ca">🇨🇦 CA +1</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    id="personalPhone"
                    placeholder="XXX XXX XXXX"
                    className="flex-1"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="workEmail">Work Email *</Label>
                <Input
                  id="workEmail"
                  type="email"
                  placeholder="user@company.com"
                  required
                />
              </div>
              <div>
                <Label htmlFor="personalEmail">Personal Email *</Label>
                <Input
                  id="personalEmail"
                  type="email"
                  placeholder="user@abc.com"
                  required
                />
              </div>
            </div>

            {/* SIP Address Section */}
            {showSipAddress ? (
              <div className="space-y-3 p-4 bg-gray-50 rounded-md">
                <button
                  type="button"
                  onClick={() => setShowSipAddress(false)}
                  className="text-blue-600 text-sm flex items-center gap-1 hover:text-blue-700"
                >
                  - Remove SIP Address
                </button>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="sipAddress">SIP Address *</Label>
                    <Input
                      id="sipAddress"
                      placeholder="Enter address"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sipPassword">SIP Password *</Label>
                    <Input
                      id="sipPassword"
                      type="password"
                      placeholder="Enter Password"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowSipAddress(true)}
                className="text-blue-600 text-sm flex items-center gap-1 hover:text-blue-700"
              >
                + Add SIP Address
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
