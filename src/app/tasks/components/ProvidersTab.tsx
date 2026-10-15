'use client'

import { useState } from 'react'
import { Phone, MessageSquare, Video, X, ExternalLink, Plus } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { NMLSContactPicker } from '@/components/contacts/NMLSContactPicker'
import { LicenseStatusBadge } from '@/components/contacts/LicenseStatusBadge'
import { CompanyTypeBadge } from '@/components/contacts/CompanyTypeBadge'
import { NMLSIdDisplay } from '@/components/contacts/NMLSIdDisplay'
import { mockMLOs, mockCompanies, mockBranches, getMLODisplayName } from '@/data'

type EntityType = 'mlo' | 'company' | 'branch' | 'internal' | 'other'

interface TaskProvider {
  id: string
  entityType: EntityType
  entityId: string
  role: 'borrower' | 'lender' | 'settlement' | 'notary' | 'other'
  customRole?: string
  isPrimary?: boolean
  // Cached display data
  name: string
  nmlsId?: string
  licenseStatus?: string
  companyName?: string
  email?: string
  phone?: string
  countryCode?: string
  extension?: string
  notaryInfo?: {
    title: string
    jurisdiction: string
    licenseNumber: string
    expirationDate: string
    seal: string
    setAsWitness: boolean
  }
}

// Helper to get entity details from NMLS data
const getEntityDetails = (entityType: EntityType, entityId: string) => {
  switch (entityType) {
    case 'mlo': {
      const mlo = mockMLOs.find(m => m.id === entityId)
      if (!mlo) return null
      const company = mlo.currentCompanyId ? mockCompanies.find(c => c.id === mlo.currentCompanyId) : null
      return {
        name: getMLODisplayName(mlo),
        nmlsId: mlo.nmlsId,
        licenseStatus: mlo.mloStatus,
        companyName: company?.legalName,
        email: mlo.businessEmail || '',
        phone: mlo.businessPhone || '',
        link: `/contacts/mlo/${mlo.id}`
      }
    }
    case 'company': {
      const company = mockCompanies.find(c => c.id === entityId)
      if (!company) return null
      return {
        name: company.legalName,
        nmlsId: company.nmlsCompanyId,
        companyType: company.companyType,
        email: company.mainEmail || company.headquartersAddress.city,
        phone: company.mainPhone,
        link: `/contacts/company/${company.id}`
      }
    }
    case 'branch': {
      const branch = mockBranches.find(b => b.id === entityId)
      if (!branch) return null
      const company = mockCompanies.find(c => c.id === branch.companyId)
      return {
        name: branch.branchName,
        companyName: company?.legalName,
        email: branch.address.city,
        phone: branch.phone || 'N/A',
        link: `/contacts/branch/${branch.id}`
      }
    }
    default:
      return null
  }
}

// Example initial data - mix of NMLS and generic contacts
const exampleData = {
  borrowers: [] as TaskProvider[],
  lenders: [] as TaskProvider[],
  settlement: [] as TaskProvider[],
  notary: [] as TaskProvider[],
  other: [] as TaskProvider[]
}

export function ProvidersTab() {
  const [providers, setProviders] = useState(exampleData)
  const [draggedProvider, setDraggedProvider] = useState<TaskProvider | null>(null)
  const [showNMLSPicker, setShowNMLSPicker] = useState(false)
  const [pickerTargetRole, setPickerTargetRole] = useState<'borrower' | 'lender' | 'settlement' | 'notary' | 'other'>('borrower')

  const handleDragStart = (provider: TaskProvider) => {
    setDraggedProvider(provider)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (targetId: string) => {
    if (!draggedProvider) return
    // Implement reordering logic if needed
  }

  const handleProviderChange = (id: string, field: string, value: string) => {
    // Update provider data
    const updateProviders = (providerList: TaskProvider[]) => {
      return providerList.map(p => {
        if (p.id === id) {
          if (field.includes('.')) {
            const [parent, child] = field.split('.')
            const parentValue = p[parent as keyof TaskProvider]
            if (parentValue && typeof parentValue === 'object') {
              return { ...p, [parent]: { ...parentValue, [child]: value } }
            }
          }
          return { ...p, [field]: value }
        }
        return p
      })
    }

    setProviders({
      borrowers: updateProviders(providers.borrowers),
      lenders: updateProviders(providers.lenders),
      settlement: updateProviders(providers.settlement),
      notary: updateProviders(providers.notary),
      other: updateProviders(providers.other)
    })
  }

  // Open NMLS picker for specific role
  const openNMLSPicker = (role: typeof pickerTargetRole) => {
    setPickerTargetRole(role)
    setShowNMLSPicker(true)
  }

  // Handle NMLS contact selection
  const handleNMLSContactSelect = (selectedEntities: any[]) => {
    const newProviders = selectedEntities.map(entity => ({
      id: `${entity.entityType}-${entity.entityId}-${Date.now()}`,
      entityType: entity.entityType,
      entityId: entity.entityId,
      role: pickerTargetRole,
      name: entity.name,
      nmlsId: entity.nmlsId,
      licenseStatus: entity.licenseStatus,
      companyName: entity.companyName || entity.parentCompany,
      email: '', // Will be fetched from entity details
      phone: '',
      countryCode: 'US +1'
    }))

    const roleKey = `${pickerTargetRole}s` as keyof typeof providers
    setProviders({
      ...providers,
      [roleKey]: [...providers[roleKey], ...newProviders]
    })
  }

  const addProvider = (type: keyof typeof providers) => {
    const newProvider: TaskProvider = {
      id: Math.random().toString(),
      entityType: 'other',
      entityId: '',
      role: type.slice(0, -1) as TaskProvider['role'],
      name: '',
      email: '',
      phone: '',
      countryCode: 'US +1'
    }
    
    setProviders({
      ...providers,
      [type]: [...providers[type], newProvider]
    })
  }

  const removeProvider = (type: keyof typeof providers, id: string) => {
    setProviders({
      ...providers,
      [type]: providers[type].filter(p => p.id !== id)
    })
  }

  // Render provider card with NMLS info
  const renderProviderCard = (provider: TaskProvider) => {
    const entityDetails = provider.entityId ? getEntityDetails(provider.entityType, provider.entityId) : null

    return (
      <div 
        key={provider.id} 
        className={providerCardClasses}
        draggable
        onDragStart={() => handleDragStart(provider)}
        onDragOver={handleDragOver}
        onDrop={() => handleDrop(provider.id)}
      >
        {/* NMLS Entity Display */}
        {entityDetails && provider.entityType !== 'other' ? (
          <div className="space-y-3">
            {/* Header with NMLS Info */}
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-[#001A5B] text-base">
                    {entityDetails.name}
                  </span>
                  {entityDetails.nmlsId && (
                    <NMLSIdDisplay nmlsId={entityDetails.nmlsId} />
                  )}
                  {entityDetails.licenseStatus && (
                    <Badge variant={entityDetails.licenseStatus === 'active' ? 'default' : 'secondary'} className="text-xs">
                      {entityDetails.licenseStatus}
                    </Badge>
                  )}
                  {entityDetails.companyType && (
                    <CompanyTypeBadge type={entityDetails.companyType} />
                  )}
                </div>
                {entityDetails.companyName && (
                  <div className="text-sm text-gray-600 mt-1">
                    {entityDetails.companyName}
                  </div>
                )}
                <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                  {entityDetails.email && <span>📧 {entityDetails.email}</span>}
                  {entityDetails.phone && <span>📞 {entityDetails.phone}</span>}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-between items-center gap-2 pt-2 border-t border-gray-100">
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className={actionButtonClasses} title="Call">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className={actionButtonClasses} title="Chat">
                  <MessageSquare className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className={actionButtonClasses} title="Video Call">
                  <Video className="h-4 w-4" />
                </Button>
                {entityDetails.link && (
                  <Link href={entityDetails.link}>
                    <Button variant="ghost" size="sm" className={actionButtonClasses} title="View Profile">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className={removeButtonClasses}
                onClick={() => removeProvider(provider.role === 'borrower' ? 'borrowers' : provider.role === 'lender' ? 'lenders' : provider.role === 'settlement' ? 'settlement' : provider.role === 'notary' ? 'notary' : 'other', provider.id)}
                title="Remove"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          /* Generic/Manual Entry Display */
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
              <div>
                <div className={labelClasses}>Name</div>
                <Input 
                  value={provider.name}
                  onChange={(e) => handleProviderChange(provider.id, 'name', e.target.value)}
                  className={inputClasses}
                  placeholder="Enter name"
                />
              </div>
              <div>
                <div className={labelClasses}>Email</div>
                <Input 
                  value={provider.email}
                  onChange={(e) => handleProviderChange(provider.id, 'email', e.target.value)}
                  className={inputClasses}
                  placeholder="Enter email"
                />
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <div className="w-full sm:w-24 lg:w-32">
                  <div className={labelClasses}>Country</div>
                  <Select 
                    value={provider.countryCode}
                    onValueChange={(value) => handleProviderChange(provider.id, 'countryCode', value)}
                  >
                    <SelectTrigger className={selectClasses}>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="US +1">US +1</SelectItem>
                      <SelectItem value="UK +44">UK +44</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1">
                  <div className={labelClasses}>Phone</div>
                  <Input 
                    value={provider.phone}
                    onChange={(e) => handleProviderChange(provider.id, 'phone', e.target.value)}
                    className={inputClasses}
                    placeholder="Enter phone"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-1 sm:gap-2">
              <Button variant="ghost" size="sm" className={actionButtonClasses}>
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className={actionButtonClasses}>
                <MessageSquare className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className={actionButtonClasses}>
                <Video className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className={removeButtonClasses}
                onClick={() => removeProvider(provider.role === 'borrower' ? 'borrowers' : provider.role === 'lender' ? 'lenders' : provider.role === 'settlement' ? 'settlement' : provider.role === 'notary' ? 'notary' : 'other', provider.id)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    )
  }

  const providerCardClasses = "bg-white border border-[#E2E7F0] shadow-sm rounded-lg p-2 sm:p-3 md:p-4 hover:shadow-md hover:border-gray-300 transition-all duration-300"
  const labelClasses = "text-xs sm:text-sm font-medium text-gray-700"
  const inputClasses = "mt-1 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
  const selectClasses = "border-[#E2E7F0] focus:ring-[#001A5B]/30"
  const actionButtonClasses = "w-8 h-8 p-0 hover:bg-[#001A5B]/5 hover:text-[#001A5B]"
  const removeButtonClasses = "w-8 h-8 p-0 hover:bg-red-100 hover:text-red-600"
  const addButtonClasses = "text-sm text-[#001A5B] border-[#001A5B] hover:bg-[#001A5B] hover:text-white transition-colors"

  return (
    <>
      {/* NMLS Contact Picker Modal */}
      <NMLSContactPicker
        open={showNMLSPicker}
        onOpenChange={setShowNMLSPicker}
        onSelect={handleNMLSContactSelect}
        title="Add NMLS Contact to Task"
        description={`Select MLOs, Companies, or Branches for ${pickerTargetRole}`}
      />

      <div className="space-y-8 p-2 sm:p-4 md:p-6 max-w-[1200px] mx-auto">
        {/* Borrowers Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Borrower(s)</h3>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => openNMLSPicker('borrower')}
              className="border-[#001A5B] text-[#001A5B] hover:bg-[#001A5B] hover:text-white transition-colors"
            >
              <Plus className="h-4 w-4 mr-1" />
              Link NMLS Contact
            </Button>
          </div>
          <div className="space-y-4">
            {providers.borrowers.map((borrower) => renderProviderCard(borrower))}
            {providers.borrowers.length === 0 && (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
                No borrowers added yet. Click "Link NMLS Contact" or "Add Manually" to begin.
              </div>
            )}
          </div>
          <Button 
            variant="outline" 
            className={`${addButtonClasses} w-full sm:w-auto mt-4`}
            onClick={() => addProvider('borrowers')}
          >
            + Add Manually
          </Button>
        </div>

        {/* Lenders Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Lenders</h3>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => openNMLSPicker('lender')}
              className="border-[#001A5B] text-[#001A5B] hover:bg-[#001A5B] hover:text-white transition-colors"
            >
              <Plus className="h-4 w-4 mr-1" />
              Link NMLS Contact
            </Button>
          </div>
          <div className="space-y-4">
            {providers.lenders.map((lender) => renderProviderCard(lender))}
            {providers.lenders.length === 0 && (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
                No lenders added yet. Click "Link NMLS Contact" or add manually below.
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 mt-4">
            <Button 
              variant="outline" 
              className={`${addButtonClasses} w-full sm:w-auto`}
              onClick={() => addProvider('lenders')}
            >
              + Add Loan Officer
            </Button>
            <Button 
              variant="outline" 
              className={`${addButtonClasses} w-full sm:w-auto`}
              onClick={() => addProvider('lenders')}
            >
              + Add Processor
            </Button>
          </div>
        </div>

        {/* Settlement Providers Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Settlement Providers</h3>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => openNMLSPicker('settlement')}
              className="border-[#001A5B] text-[#001A5B] hover:bg-[#001A5B] hover:text-white transition-colors"
            >
              <Plus className="h-4 w-4 mr-1" />
              Link NMLS Contact
            </Button>
          </div>
          <div className="space-y-4">
            {providers.settlement.map((provider) => renderProviderCard(provider))}
            {providers.settlement.length === 0 && (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
                No settlement providers added yet.
              </div>
            )}
          </div>
          <div className="flex space-y-2 sm:space-y-0 sm:space-x-2 mt-4">
            <Button variant="outline" className={addButtonClasses} onClick={() => addProvider('settlement')}>
              + Add Attorney
            </Button>
            <Button variant="outline" className={`${addButtonClasses} ml-2`} onClick={() => addProvider('settlement')}>
              + Add Signing Agent
            </Button>
          </div>
        </div>

      {/* Notary Section */}
      <div>
        <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-4 text-gray-900">Notary</h3>
        <div className="space-y-4">
          {providers.notary.map((notary) => (
            <div 
              key={notary.id} 
              className={providerCardClasses}
              draggable
              onDragStart={() => handleDragStart(notary)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(notary.id)}
            >
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className={labelClasses}>Notary Title</div>
                    <Input 
                      value={notary.notaryInfo?.title}
                      onChange={(e) => handleProviderChange(notary.id, 'notaryInfo.title', e.target.value)}
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <div className={labelClasses}>Notary Jurisdiction</div>
                    <Select 
                      value={notary.notaryInfo?.jurisdiction}
                      onValueChange={(value) => handleProviderChange(notary.id, 'notaryInfo.jurisdiction', value)}
                    >
                      <SelectTrigger className={selectClasses}>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="New York">New York</SelectItem>
                        <SelectItem value="California">California</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className={labelClasses}>Notary's License Number</div>
                    <Input 
                      value={notary.notaryInfo?.licenseNumber}
                      onChange={(e) => handleProviderChange(notary.id, 'notaryInfo.licenseNumber', e.target.value)}
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <div className={labelClasses}>Notary's License Expiry Date</div>
                    <Input 
                      type="date"
                      value={notary.notaryInfo?.expirationDate}
                      onChange={(e) => handleProviderChange(notary.id, 'notaryInfo.expirationDate', e.target.value)}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <div className={labelClasses}>Seal</div>
                  <Input 
                    value={notary.notaryInfo?.seal}
                    onChange={(e) => handleProviderChange(notary.id, 'notaryInfo.seal', e.target.value)}
                    className={inputClasses}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    checked={notary.notaryInfo?.setAsWitness}
                    onCheckedChange={(checked) => 
                      handleProviderChange(notary.id, 'notaryInfo.setAsWitness', checked.toString())
                    }
                  />
                  <span className="text-xs sm:text-sm text-gray-600">Set as witness</span>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className={labelClasses}>Contact Person Name</div>
                    <Input 
                      value={notary.name}
                      onChange={(e) => handleProviderChange(notary.id, 'name', e.target.value)}
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <div className={labelClasses}>Email</div>
                    <Input 
                      value={notary.email}
                      onChange={(e) => handleProviderChange(notary.id, 'email', e.target.value)}
                      className={inputClasses}
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                    <div className="w-full sm:w-24 lg:w-32">
                      <div className={labelClasses}>Country</div>
                      <Select 
                        value={notary.countryCode}
                        onValueChange={(value) => handleProviderChange(notary.id, 'countryCode', value)}
                      >
                        <SelectTrigger className={selectClasses}>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="US +1">US +1</SelectItem>
                          <SelectItem value="UK +44">UK +44</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-1">
                      <div className={labelClasses}>Phone</div>
                      <Input 
                        value={notary.phone}
                        onChange={(e) => handleProviderChange(notary.id, 'phone', e.target.value)}
                        className={inputClasses}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

        {/* Other Participants Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Other Participants</h3>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => openNMLSPicker('other')}
              className="border-[#001A5B] text-[#001A5B] hover:bg-[#001A5B] hover:text-white transition-colors"
            >
              <Plus className="h-4 w-4 mr-1" />
              Link NMLS Contact
            </Button>
          </div>
          <div className="space-y-4">
            {providers.other.map((participant) => renderProviderCard(participant))}
            {providers.other.length === 0 && (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
                No other participants added yet.
              </div>
            )}
          </div>
          <Button 
            variant="outline" 
            className={`${addButtonClasses} w-full sm:w-auto mt-4`}
            onClick={() => addProvider('other')}
          >
            + Add Another Witness
          </Button>
        </div>
      </div>
    </>
  )
} 
