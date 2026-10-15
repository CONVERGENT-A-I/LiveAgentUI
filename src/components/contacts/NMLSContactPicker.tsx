'use client'

import { useState, useMemo } from 'react'
import { Search, X, Building2, MapPin, User, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { LicenseStatusBadge } from './LicenseStatusBadge'
import { CompanyTypeBadge } from './CompanyTypeBadge'
import { NMLSIdDisplay } from './NMLSIdDisplay'
import { mockMLOs, mockCompanies, mockBranches, getMLODisplayName } from '@/data'
import type { MLO, Company, Branch } from '@/types'

type EntityType = 'mlo' | 'company' | 'branch' | 'internal'

interface SelectedEntity {
  entityType: EntityType
  entityId: string
  name: string
  nmlsId?: string
  licenseStatus?: string
  companyName?: string
  companyType?: string
  parentCompany?: string
  location?: string
}

interface NMLSContactPickerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelect: (entities: SelectedEntity[]) => void
  multiSelect?: boolean
  excludeIds?: { type: EntityType; id: string }[]
  title?: string
  description?: string
}

export function NMLSContactPicker({
  open,
  onOpenChange,
  onSelect,
  multiSelect = true,
  excludeIds = [],
  title = 'Select NMLS Contacts',
  description = 'Choose MLOs, Companies, or Branches'
}: NMLSContactPickerProps) {
  const [activeTab, setActiveTab] = useState<EntityType>('mlo')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedEntities, setSelectedEntities] = useState<SelectedEntity[]>([])
  const [filterActiveOnly, setFilterActiveOnly] = useState(true)

  // Check if entity is excluded
  const isExcluded = (type: EntityType, id: string) => {
    return excludeIds.some(ex => ex.type === type && ex.id === id)
  }

  // Filter and search MLOs
  const filteredMLOs = useMemo(() => {
    let filtered = mockMLOs.filter(mlo => !isExcluded('mlo', mlo.id))

    // Filter by active status
    if (filterActiveOnly) {
      filtered = filtered.filter(mlo => mlo.mloStatus === 'active')
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(mlo =>
        mlo.firstName.toLowerCase().includes(query) ||
        mlo.lastName.toLowerCase().includes(query) ||
        mlo.nmlsId.includes(query) ||
        mlo.businessEmail?.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [searchQuery, filterActiveOnly])

  // Filter and search Companies
  const filteredCompanies = useMemo(() => {
    let filtered = mockCompanies.filter(company => !isExcluded('company', company.id))

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(company =>
        company.legalName.toLowerCase().includes(query) ||
        company.dbaName?.toLowerCase().includes(query) ||
        company.nmlsCompanyId.includes(query) ||
        company.headquartersAddress.city.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [searchQuery])

  // Filter and search Branches
  const filteredBranches = useMemo(() => {
    let filtered = mockBranches.filter(branch => !isExcluded('branch', branch.id))

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(branch =>
        branch.branchName.toLowerCase().includes(query) ||
        branch.address.city.toLowerCase().includes(query) ||
        branch.address.state.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [searchQuery])

  // Get company by ID
  const getCompany = (companyId: string) => {
    return mockCompanies.find(c => c.id === companyId)
  }

  // Toggle selection
  const toggleSelection = (entity: SelectedEntity) => {
    const isSelected = selectedEntities.some(
      e => e.entityType === entity.entityType && e.entityId === entity.entityId
    )

    if (isSelected) {
      setSelectedEntities(selectedEntities.filter(
        e => !(e.entityType === entity.entityType && e.entityId === entity.entityId)
      ))
    } else {
      if (multiSelect) {
        setSelectedEntities([...selectedEntities, entity])
      } else {
        setSelectedEntities([entity])
      }
    }
  }

  // Check if entity is selected
  const isSelected = (type: EntityType, id: string) => {
    return selectedEntities.some(e => e.entityType === type && e.entityId === id)
  }

  // Handle confirm
  const handleConfirm = () => {
    onSelect(selectedEntities)
    setSelectedEntities([])
    setSearchQuery('')
    onOpenChange(false)
  }

  // Handle cancel
  const handleCancel = () => {
    setSelectedEntities([])
    setSearchQuery('')
    onOpenChange(false)
  }

  const tabs = [
    { type: 'mlo' as EntityType, label: 'MLOs', icon: User, count: filteredMLOs.length },
    { type: 'company' as EntityType, label: 'Companies', icon: Building2, count: filteredCompanies.length },
    { type: 'branch' as EntityType, label: 'Branches', icon: MapPin, count: filteredBranches.length },
    { type: 'internal' as EntityType, label: 'Internal', icon: Users, count: 0 }
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            {title}
          </DialogTitle>
          {description && (
            <p className="text-sm text-gray-600 mt-2">{description}</p>
          )}
        </DialogHeader>

        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by name, NMLS ID, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
            />
          </div>

          {/* Tabs */}
          <div className="flex gap-1 border-b border-gray-200">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.type}
                  onClick={() => setActiveTab(tab.type)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all ${
                    activeTab === tab.type
                      ? 'text-[#001A5B] border-b-2 border-[#001A5B] bg-[#001A5B]/5'
                      : 'text-gray-500 hover:text-[#001A5B]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                  <Badge variant="secondary" className="ml-1">
                    {tab.count}
                  </Badge>
                </button>
              )
            })}
          </div>

          {/* Filters */}
          {activeTab === 'mlo' && (
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={filterActiveOnly}
                  onChange={(e) => setFilterActiveOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-[#001A5B] focus:ring-[#001A5B]"
                />
                Active Licenses Only
              </label>
            </div>
          )}

          {/* Content */}
          <div className="max-h-[400px] overflow-y-auto space-y-2">
            {/* MLOs Tab */}
            {activeTab === 'mlo' && (
              <>
                {filteredMLOs.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No MLOs found matching your search
                  </div>
                ) : (
                  filteredMLOs.map((mlo) => {
                    const company = mlo.currentCompanyId ? getCompany(mlo.currentCompanyId) : null
                    const selected = isSelected('mlo', mlo.id)
                    
                    return (
                      <div
                        key={mlo.id}
                        onClick={() => toggleSelection({
                          entityType: 'mlo',
                          entityId: mlo.id,
                          name: getMLODisplayName(mlo),
                          nmlsId: mlo.nmlsId,
                          licenseStatus: mlo.mloStatus,
                          companyName: company?.legalName
                        })}
                        className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                          selected
                            ? 'border-[#001A5B] bg-[#001A5B]/5'
                            : 'border-[#E2E7F0] hover:border-[#001A5B]/50 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => {}}
                          className="h-4 w-4 rounded border-gray-300 text-[#001A5B] focus:ring-[#001A5B]"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-[#001A5B]">
                              {getMLODisplayName(mlo)}
                            </span>
                            <NMLSIdDisplay nmlsId={mlo.nmlsId} />
                            <Badge variant={mlo.mloStatus === 'active' ? 'default' : 'secondary'} className="text-xs">
                              {mlo.mloStatus}
                            </Badge>
                          </div>
                          {company && (
                            <div className="text-sm text-gray-600 mt-1">
                              {company.legalName}
                            </div>
                          )}
                          {mlo.businessEmail && (
                            <div className="text-xs text-gray-500 mt-1">
                              {mlo.businessEmail}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })
                )}
              </>
            )}

            {/* Companies Tab */}
            {activeTab === 'company' && (
              <>
                {filteredCompanies.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No companies found matching your search
                  </div>
                ) : (
                  filteredCompanies.map((company) => {
                    const selected = isSelected('company', company.id)
                    
                    return (
                      <div
                        key={company.id}
                        onClick={() => toggleSelection({
                          entityType: 'company',
                          entityId: company.id,
                          name: company.legalName,
                          nmlsId: company.nmlsCompanyId,
                          companyType: company.companyType,
                          location: `${company.headquartersAddress.city}, ${company.headquartersAddress.state}`
                        })}
                        className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                          selected
                            ? 'border-[#001A5B] bg-[#001A5B]/5'
                            : 'border-[#E2E7F0] hover:border-[#001A5B]/50 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => {}}
                          className="h-4 w-4 rounded border-gray-300 text-[#001A5B] focus:ring-[#001A5B]"
                        />
                        <Building2 className="h-10 w-10 text-[#001A5B]/70 flex-shrink-0" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-[#001A5B]">
                              {company.legalName}
                            </span>
                            <CompanyTypeBadge type={company.companyType} />
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            HQ: {company.headquartersAddress.city}, {company.headquartersAddress.state}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            NMLS #{company.nmlsCompanyId}
                          </div>
                        </div>
                      </div>
                    )
                  })
                )}
              </>
            )}

            {/* Branches Tab */}
            {activeTab === 'branch' && (
              <>
                {filteredBranches.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No branches found matching your search
                  </div>
                ) : (
                  filteredBranches.map((branch) => {
                    const company = getCompany(branch.companyId)
                    const selected = isSelected('branch', branch.id)
                    
                    return (
                      <div
                        key={branch.id}
                        onClick={() => toggleSelection({
                          entityType: 'branch',
                          entityId: branch.id,
                          name: branch.branchName,
                          parentCompany: company?.legalName,
                          location: `${branch.address.city}, ${branch.address.state}`
                        })}
                        className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                          selected
                            ? 'border-[#001A5B] bg-[#001A5B]/5'
                            : 'border-[#E2E7F0] hover:border-[#001A5B]/50 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => {}}
                          className="h-4 w-4 rounded border-gray-300 text-[#001A5B] focus:ring-[#001A5B]"
                        />
                        <MapPin className="h-10 w-10 text-[#001A5B]/70 flex-shrink-0" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-[#001A5B]">
                              {branch.branchName}
                            </span>
                            {company && (
                              <CompanyTypeBadge type={company.companyType} />
                            )}
                          </div>
                          {company && (
                            <div className="text-sm text-gray-600 mt-1">
                              Parent: {company.legalName}
                            </div>
                          )}
                          <div className="text-xs text-gray-500 mt-1">
                            {branch.address.city}, {branch.address.state} {branch.address.zipCode}
                          </div>
                        </div>
                      </div>
                    )
                  })
                )}
              </>
            )}

            {/* Internal Staff Tab */}
            {activeTab === 'internal' && (
              <div className="text-center py-12 text-gray-500">
                <Users className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                <p className="font-medium">Internal Staff Coming Soon</p>
                <p className="text-sm mt-1">This feature will be available in a future update</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="text-sm text-[#001A5B] font-semibold">
              {selectedEntities.length} Selected
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleCancel}
                className="border-[#E2E7F0] hover:border-gray-300"
              >
                Cancel
              </Button>
              <Button
                onClick={handleConfirm}
                disabled={selectedEntities.length === 0}
                className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all disabled:opacity-50"
              >
                Add Selected
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
