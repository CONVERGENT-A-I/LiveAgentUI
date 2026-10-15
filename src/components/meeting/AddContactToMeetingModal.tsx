'use client'

import { useState, useMemo } from 'react'
import { Search, X, Building2, MapPin, User, Users, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { NMLSIdDisplay } from '@/components/contacts/NMLSIdDisplay'
import { CompanyTypeBadge } from '@/components/contacts/CompanyTypeBadge'
import { mockMLOs, mockCompanies, mockBranches, getMLODisplayName } from '@/data'
import type { CompanyType } from '@/types'

type EntityType = 'mlo' | 'company' | 'branch' | 'internal'

interface MeetingParticipant {
  id: string
  entityType: EntityType
  entityId: string
  name: string
  nmlsId?: string
  licenseStatus?: string
  companyName?: string
  companyType?: CompanyType
  avatar?: string
}

interface AddContactToMeetingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddParticipants: (participants: MeetingParticipant[]) => void
  existingParticipantIds?: string[] // IDs of participants already in the meeting
  meetingTitle?: string
}

export function AddContactToMeetingModal({
  open,
  onOpenChange,
  onAddParticipants,
  existingParticipantIds = [],
  meetingTitle = 'Meeting'
}: AddContactToMeetingModalProps) {
  const [activeTab, setActiveTab] = useState<EntityType>('mlo')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedParticipants, setSelectedParticipants] = useState<MeetingParticipant[]>([])
  const [filterActiveOnly, setFilterActiveOnly] = useState(true)

  // Check if entity is already in meeting or selected
  const isExcluded = (type: EntityType, id: string) => {
    const participantId = `${type}-${id}`
    return existingParticipantIds.includes(participantId) ||
           selectedParticipants.some(p => p.id === participantId)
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
  }, [searchQuery, filterActiveOnly, existingParticipantIds, selectedParticipants])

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
  }, [searchQuery, existingParticipantIds, selectedParticipants])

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
  }, [searchQuery, existingParticipantIds, selectedParticipants])

  // Get company by ID
  const getCompany = (companyId: string) => {
    return mockCompanies.find(c => c.id === companyId)
  }

  // Toggle selection
  const toggleSelection = (participant: MeetingParticipant) => {
    const isSelected = selectedParticipants.some(p => p.id === participant.id)

    if (isSelected) {
      setSelectedParticipants(selectedParticipants.filter(p => p.id !== participant.id))
    } else {
      setSelectedParticipants([...selectedParticipants, participant])
    }
  }

  // Check if entity is selected
  const isSelected = (type: EntityType, id: string) => {
    return selectedParticipants.some(p => p.id === `${type}-${id}`)
  }

  // Handle add participants
  const handleAdd = () => {
    onAddParticipants(selectedParticipants)
    setSelectedParticipants([])
    setSearchQuery('')
    onOpenChange(false)
  }

  // Handle cancel
  const handleCancel = () => {
    setSelectedParticipants([])
    setSearchQuery('')
    onOpenChange(false)
  }

  const tabs = [
    { type: 'mlo' as EntityType, label: 'MLOs', icon: User, count: filteredMLOs.length },
    { type: 'company' as EntityType, label: 'Companies', icon: Building2, count: filteredCompanies.length },
    { type: 'branch' as EntityType, label: 'Branches', icon: MapPin, count: filteredBranches.length },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Add Participants to {meetingTitle}
          </DialogTitle>
          <p className="text-sm text-gray-600 mt-2">
            Select MLOs, Companies, or Branches to add to this meeting
          </p>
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
          <div className="max-h-[380px] overflow-y-auto space-y-2">
            {/* MLOs Tab */}
            {activeTab === 'mlo' && (
              <>
                {filteredMLOs.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Users className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p className="font-medium">No MLOs found</p>
                    <p className="text-sm mt-1">Try adjusting your search or filters</p>
                  </div>
                ) : (
                  filteredMLOs.map((mlo) => {
                    const company = mlo.currentCompanyId ? getCompany(mlo.currentCompanyId) : null
                    const participantId = `mlo-${mlo.id}`
                    const selected = isSelected('mlo', mlo.id)
                    
                    return (
                      <div
                        key={mlo.id}
                        onClick={() => toggleSelection({
                          id: participantId,
                          entityType: 'mlo',
                          entityId: mlo.id,
                          name: getMLODisplayName(mlo),
                          nmlsId: mlo.nmlsId,
                          licenseStatus: mlo.mloStatus,
                          companyName: company?.legalName,
                          avatar: mlo.avatarUrl
                        })}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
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
                        <User className="h-10 w-10 text-[#001A5B]/70" />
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
                            <div className="text-sm text-gray-600 mt-1">{company.legalName}</div>
                          )}
                          {mlo.primaryState && (
                            <div className="text-xs text-gray-500 mt-1">{mlo.primaryState}</div>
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
                  <div className="text-center py-12 text-gray-500">
                    <Building2 className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p className="font-medium">No companies found</p>
                    <p className="text-sm mt-1">Try adjusting your search</p>
                  </div>
                ) : (
                  filteredCompanies.map((company) => {
                    const participantId = `company-${company.id}`
                    const selected = isSelected('company', company.id)
                    
                    return (
                      <div
                        key={company.id}
                        onClick={() => toggleSelection({
                          id: participantId,
                          entityType: 'company',
                          entityId: company.id,
                          name: company.legalName,
                          nmlsId: company.nmlsCompanyId,
                          companyType: company.companyType,
                          avatar: company.logoUrl
                        })}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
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
                        <Building2 className="h-10 w-10 text-[#001A5B]/70" />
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
                          <div className="text-xs text-gray-500 mt-1">NMLS #{company.nmlsCompanyId}</div>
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
                  <div className="text-center py-12 text-gray-500">
                    <MapPin className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p className="font-medium">No branches found</p>
                    <p className="text-sm mt-1">Try adjusting your search</p>
                  </div>
                ) : (
                  filteredBranches.map((branch) => {
                    const company = getCompany(branch.companyId)
                    const participantId = `branch-${branch.id}`
                    const selected = isSelected('branch', branch.id)
                    
                    return (
                      <div
                        key={branch.id}
                        onClick={() => toggleSelection({
                          id: participantId,
                          entityType: 'branch',
                          entityId: branch.id,
                          name: branch.branchName,
                          companyName: company?.legalName,
                          companyType: company?.companyType
                        })}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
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
                        <MapPin className="h-10 w-10 text-[#001A5B]/70" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-[#001A5B]">
                              {branch.branchName}
                            </span>
                            {company && <CompanyTypeBadge type={company.companyType} />}
                          </div>
                          {company && (
                            <div className="text-sm text-gray-600 mt-1">Parent: {company.legalName}</div>
                          )}
                          <div className="text-xs text-gray-500 mt-1">
                            {branch.address.city}, {branch.address.state}
                          </div>
                        </div>
                      </div>
                    )
                  })
                )}
              </>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="text-sm text-[#001A5B] font-semibold">
              {selectedParticipants.length} Selected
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
                onClick={handleAdd}
                disabled={selectedParticipants.length === 0}
                className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all disabled:opacity-50"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add {selectedParticipants.length > 0 ? `(${selectedParticipants.length})` : ''}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
