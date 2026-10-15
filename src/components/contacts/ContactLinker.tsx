'use client'

import { useState } from 'react'
import { Search, X, Building2, Users, MapPin, Link as LinkIcon, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { mockMLOs, mockCompanies, mockBranches } from '@/data'
import type { MLO, Company, Branch } from '@/types'

type ContactEntity = 
  | { type: 'mlo'; entity: MLO }
  | { type: 'company'; entity: Company }
  | { type: 'branch'; entity: Branch }

interface LinkedContact {
  id: string
  type: 'mlo' | 'company' | 'branch'
  name: string
  subtitle?: string
}

interface ContactLinkerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  linkedContacts: LinkedContact[]
  onLink: (contacts: LinkedContact[]) => void
  allowedTypes?: ('mlo' | 'company' | 'branch')[]
  maxSelection?: number
  title?: string
  description?: string
}

export function ContactLinker({
  open,
  onOpenChange,
  linkedContacts,
  onLink,
  allowedTypes = ['mlo', 'company', 'branch'],
  maxSelection,
  title = 'Link Contacts',
  description = 'Search and select contacts to link to this item'
}: ContactLinkerProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedContacts, setSelectedContacts] = useState<LinkedContact[]>(linkedContacts)
  const [activeFilter, setActiveFilter] = useState<'all' | 'mlo' | 'company' | 'branch'>('all')

  // Combine all entities
  const allEntities: ContactEntity[] = [
    ...mockMLOs.filter(() => allowedTypes.includes('mlo')).map(mlo => ({ type: 'mlo' as const, entity: mlo })),
    ...mockCompanies.filter(() => allowedTypes.includes('company')).map(company => ({ type: 'company' as const, entity: company })),
    ...mockBranches.filter(() => allowedTypes.includes('branch')).map(branch => ({ type: 'branch' as const, entity: branch }))
  ]

  // Filter entities
  const filteredEntities = allEntities.filter(item => {
    // Type filter
    if (activeFilter !== 'all' && item.type !== activeFilter) return false

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      if (item.type === 'mlo') {
        const mlo = item.entity as MLO
        const fullName = `${mlo.firstName} ${mlo.lastName}`.toLowerCase()
        return fullName.includes(query) || mlo.nmlsId.toLowerCase().includes(query)
      } else if (item.type === 'company') {
        const company = item.entity as Company
        return company.legalName.toLowerCase().includes(query) || company.nmlsCompanyId.toLowerCase().includes(query)
      } else if (item.type === 'branch') {
        const branch = item.entity as Branch
        return branch.branchName.toLowerCase().includes(query)
      }
    }
    return true
  })

  const isSelected = (id: string) => selectedContacts.some(c => c.id === id)

  const handleToggle = (item: ContactEntity) => {
    const id = item.entity.id
    
    if (isSelected(id)) {
      setSelectedContacts(selectedContacts.filter(c => c.id !== id))
    } else {
      if (maxSelection && selectedContacts.length >= maxSelection) {
        return // Don't allow more selections
      }

      let linkedContact: LinkedContact
      if (item.type === 'mlo') {
        const mlo = item.entity as MLO
        linkedContact = {
          id: mlo.id,
          type: 'mlo',
          name: `${mlo.firstName} ${mlo.lastName}`,
          subtitle: mlo.jobTitle
        }
      } else if (item.type === 'company') {
        const company = item.entity as Company
        linkedContact = {
          id: company.id,
          type: 'company',
          name: company.legalName,
          subtitle: `NMLS: ${company.nmlsCompanyId}`
        }
      } else {
        const branch = item.entity as Branch
        linkedContact = {
          id: branch.id,
          type: 'branch',
          name: branch.branchName,
          subtitle: `${branch.address.city}, ${branch.address.state}`
        }
      }
      
      setSelectedContacts([...selectedContacts, linkedContact])
    }
  }

  const handleSave = () => {
    onLink(selectedContacts)
    onOpenChange(false)
  }

  const getTypeIcon = (type: 'mlo' | 'company' | 'branch') => {
    switch (type) {
      case 'mlo':
        return <Users className="h-4 w-4" />
      case 'company':
        return <Building2 className="h-4 w-4" />
      case 'branch':
        return <MapPin className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: 'mlo' | 'company' | 'branch') => {
    switch (type) {
      case 'mlo':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'company':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'branch':
        return 'bg-green-100 text-green-800 border-green-200'
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            {title}
          </DialogTitle>
          {description && (
            <p className="text-sm text-gray-600 mt-2">{description}</p>
          )}
        </DialogHeader>

        {/* Selected Contacts */}
        {selectedContacts.length > 0 && (
          <div className="pb-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-gray-700">
                Selected ({selectedContacts.length}{maxSelection ? `/${maxSelection}` : ''})
              </h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedContacts([])}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Clear All
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedContacts.map(contact => (
                <div
                  key={contact.id}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg border border-gray-300"
                >
                  <Badge className={`${getTypeColor(contact.type)} text-xs`}>
                    {contact.type.toUpperCase()}
                  </Badge>
                  <span className="text-sm font-medium text-gray-900">{contact.name}</span>
                  <button
                    onClick={() => setSelectedContacts(selectedContacts.filter(c => c.id !== contact.id))}
                    className="text-gray-500 hover:text-red-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search and Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by name, NMLS ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2">
            <Button
              variant={activeFilter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter('all')}
              className={activeFilter === 'all' ? 'bg-[#001A5B]' : ''}
            >
              All
            </Button>
            {allowedTypes.includes('mlo') && (
              <Button
                variant={activeFilter === 'mlo' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveFilter('mlo')}
                className={activeFilter === 'mlo' ? 'bg-[#001A5B]' : ''}
              >
                <Users className="h-4 w-4 mr-1" />
                MLOs
              </Button>
            )}
            {allowedTypes.includes('company') && (
              <Button
                variant={activeFilter === 'company' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveFilter('company')}
                className={activeFilter === 'company' ? 'bg-[#001A5B]' : ''}
              >
                <Building2 className="h-4 w-4 mr-1" />
                Companies
              </Button>
            )}
            {allowedTypes.includes('branch') && (
              <Button
                variant={activeFilter === 'branch' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveFilter('branch')}
                className={activeFilter === 'branch' ? 'bg-[#001A5B]' : ''}
              >
                <MapPin className="h-4 w-4 mr-1" />
                Branches
              </Button>
            )}
          </div>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto">
          {filteredEntities.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No contacts found matching your search.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredEntities.map(item => {
                const selected = isSelected(item.entity.id)
                let name = ''
                let subtitle = ''
                
                if (item.type === 'mlo') {
                  const mlo = item.entity as MLO
                  name = `${mlo.firstName} ${mlo.lastName}`
                  subtitle = `${mlo.jobTitle} • NMLS: ${mlo.nmlsId}`
                } else if (item.type === 'company') {
                  const company = item.entity as Company
                  name = company.legalName
                  subtitle = `NMLS: ${company.nmlsCompanyId}`
                } else {
                  const branch = item.entity as Branch
                  name = branch.branchName
                  subtitle = `${branch.address.city}, ${branch.address.state}`
                }

                return (
                  <button
                    key={item.entity.id}
                    onClick={() => handleToggle(item)}
                    disabled={maxSelection ? selectedContacts.length >= maxSelection && !selected : false}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                      selected
                        ? 'border-[#001A5B] bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    } ${maxSelection && selectedContacts.length >= maxSelection && !selected ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${getTypeColor(item.type)} flex items-center justify-center`}>
                          {getTypeIcon(item.type)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{name}</p>
                          <p className="text-sm text-gray-600">{subtitle}</p>
                        </div>
                      </div>
                      {selected && (
                        <div className="w-6 h-6 rounded-full bg-[#001A5B] flex items-center justify-center">
                          <Check className="h-4 w-4 text-white" />
                        </div>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-2 border-[#E2E7F0] hover:border-gray-300 hover:bg-gray-50"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg"
          >
            <LinkIcon className="h-4 w-4 mr-2" />
            Link {selectedContacts.length} Contact{selectedContacts.length !== 1 ? 's' : ''}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
