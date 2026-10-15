'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Plus, Filter, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCallBanner } from '@/contexts/CallBannerContext'
import { useChat } from '@/contexts/ChatContext'
import { AddContactModal } from '@/components/add-contact-modal'

// Import mock data and helper functions
import { 
  mockMLOs, 
  mockCompanies, 
  mockBranches, 
  getMLOStatesLicensed, 
  getCompanyStatesLicensed, 
  getBranchCountByCompany, 
  getMLOCountByCompany,
  getMLOById,
  getCompanyById,
  getBranchById
} from '@/data'
import type { MLO, Company, Branch, MLOStatus, CompanyType, LicenseStatus } from '@/types'

// Import new card components
import { MLOCard } from '@/components/contacts/MLOCard'
import { CompanyCard } from '@/components/contacts/CompanyCard'
import { BranchCard } from '@/components/contacts/BranchCard'

type ContactTab = 'MLOs' | 'Companies' | 'Branches' | 'Internal'

interface MLOFilters {
  status: MLOStatus | 'all'
  state: string
  company: string
}

interface CompanyFilters {
  companyType: CompanyType | 'all'
  state: string
  partnershipStatus: string
}

interface BranchFilters {
  company: string
  state: string
}

export default function ContactsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddContactModal, setShowAddContactModal] = useState(false)
  const [activeTab, setActiveTab] = useState<ContactTab>('MLOs')
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)
  
  // Advanced Filters
  const [mloFilters, setMLOFilters] = useState<MLOFilters>({
    status: 'all',
    state: 'all',
    company: 'all'
  })
  
  const [companyFilters, setCompanyFilters] = useState<CompanyFilters>({
    companyType: 'all',
    state: 'all',
    partnershipStatus: 'all'
  })
  
  const [branchFilters, setBranchFilters] = useState<BranchFilters>({
    company: 'all',
    state: 'all'
  })
  
  const router = useRouter()
  const { setShowCallBanner, setPhoneNumber } = useCallBanner()
  const { startNewChatWith } = useChat()

  // Handle call action
  const handleCallClick = (mlo: MLO) => {
    setPhoneNumber(mlo.businessPhone)
    setShowCallBanner(true, {
      name: `${mlo.firstName} ${mlo.lastName}`,
      phoneNumber: mlo.businessPhone,
      callType: 'Outgoing Voice Call',
      via: mlo.jobTitle
    })
  }

  // Handle message action
  const handleChatClick = (mlo: MLO) => {
    startNewChatWith(`${mlo.firstName} ${mlo.lastName}`)
  }

  // Handle video action
  const handleVideoClick = () => {
    router.push('/meeting')
  }

  // Clear all filters
  const clearAllFilters = () => {
    setSearchQuery('')
    setMLOFilters({ status: 'all', state: 'all', company: 'all' })
    setCompanyFilters({ companyType: 'all', state: 'all', partnershipStatus: 'all' })
    setBranchFilters({ company: 'all', state: 'all' })
  }

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    if (activeTab === 'MLOs') {
      return mloFilters.status !== 'all' || mloFilters.state !== 'all' || mloFilters.company !== 'all'
    } else if (activeTab === 'Companies') {
      return companyFilters.companyType !== 'all' || companyFilters.state !== 'all' || companyFilters.partnershipStatus !== 'all'
    } else if (activeTab === 'Branches') {
      return branchFilters.company !== 'all' || branchFilters.state !== 'all'
    }
    return false
  }, [activeTab, mloFilters, companyFilters, branchFilters])

  // Filter MLOs based on search and advanced filters
  const filteredMLOs = useMemo(() => {
    let filtered = mockMLOs

    // Text search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(mlo => {
        const fullName = `${mlo.firstName} ${mlo.lastName}`.toLowerCase()
        const nmlsId = mlo.nmlsId.toLowerCase()
        const email = mlo.businessEmail.toLowerCase()
        const phone = mlo.businessPhone.toLowerCase()
        
        return fullName.includes(query) || 
               nmlsId.includes(query) ||
               email.includes(query) ||
               phone.includes(query)
      })
    }

    // Advanced filters
    if (mloFilters.status !== 'all') {
      filtered = filtered.filter(mlo => mlo.mloStatus === mloFilters.status)
    }

    if (mloFilters.state !== 'all') {
      filtered = filtered.filter(mlo => {
        const states = getMLOStatesLicensed(mlo.id)
        return states.includes(mloFilters.state as any)
      })
    }

    if (mloFilters.company !== 'all') {
      filtered = filtered.filter(mlo => mlo.currentCompanyId === mloFilters.company)
    }

    return filtered
  }, [searchQuery, mloFilters])

  // Filter companies based on search and advanced filters
  const filteredCompanies = useMemo(() => {
    let filtered = mockCompanies

    // Text search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(company => {
        const legalName = company.legalName.toLowerCase()
        const dbaName = company.dbaName?.toLowerCase() || ''
        const nmlsId = company.nmlsCompanyId.toLowerCase()
        const city = company.headquartersAddress.city.toLowerCase()
        const state = company.headquartersAddress.state.toLowerCase()
        
        return legalName.includes(query) || 
               dbaName.includes(query) ||
               nmlsId.includes(query) ||
               city.includes(query) ||
               state.includes(query)
      })
    }

    // Advanced filters
    if (companyFilters.companyType !== 'all') {
      filtered = filtered.filter(company => company.companyType === companyFilters.companyType)
    }

    if (companyFilters.state !== 'all') {
      filtered = filtered.filter(company => {
        const states = getCompanyStatesLicensed(company.id)
        return states.includes(companyFilters.state as any) || 
               company.headquartersAddress.state === companyFilters.state
      })
    }

    if (companyFilters.partnershipStatus !== 'all') {
      filtered = filtered.filter(company => company.partnershipStatus === companyFilters.partnershipStatus)
    }

    return filtered
  }, [searchQuery, companyFilters])

  // Filter branches based on search and advanced filters
  const filteredBranches = useMemo(() => {
    let filtered = mockBranches

    // Text search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(branch => {
        const branchName = branch.branchName.toLowerCase()
        const nmlsId = branch.nmlsBranchId?.toLowerCase() || ''
        const city = branch.address.city.toLowerCase()
        const state = branch.address.state.toLowerCase()
        
        return branchName.includes(query) || 
               nmlsId.includes(query) ||
               city.includes(query) ||
               state.includes(query)
      })
    }

    // Advanced filters
    if (branchFilters.company !== 'all') {
      filtered = filtered.filter(branch => branch.companyId === branchFilters.company)
    }

    if (branchFilters.state !== 'all') {
      filtered = filtered.filter(branch => branch.address.state === branchFilters.state)
    }

    return filtered
  }, [searchQuery, branchFilters])

  // Get unique states for filter dropdowns
  const allStates = useMemo(() => {
    const stateSet = new Set<string>()
    
    if (activeTab === 'MLOs') {
      mockMLOs.forEach(mlo => {
        const states = getMLOStatesLicensed(mlo.id)
        states.forEach(state => stateSet.add(state))
      })
    } else if (activeTab === 'Companies') {
      mockCompanies.forEach(company => {
        stateSet.add(company.headquartersAddress.state)
        const states = getCompanyStatesLicensed(company.id)
        states.forEach(state => stateSet.add(state))
      })
    } else if (activeTab === 'Branches') {
      mockBranches.forEach(branch => {
        stateSet.add(branch.address.state)
      })
    }
    
    return Array.from(stateSet).sort()
  }, [activeTab])

  // Render content based on active tab
  const renderContent = () => {
    // MLOs Tab
    if (activeTab === 'MLOs') {
      if (filteredMLOs.length === 0) {
        return (
          <div className="px-6 py-12 text-center">
            <p className="text-gray-500">No MLOs found matching "{searchQuery}"</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting your search</p>
          </div>
        )
      }

      return (
        <div className="px-6 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredMLOs.map(mlo => {
              const statesLicensed = getMLOStatesLicensed(mlo.id)
              const company = mlo.currentCompanyId ? getCompanyById(mlo.currentCompanyId) : undefined
              
              return (
                <MLOCard
                  key={mlo.id}
                  mlo={mlo}
                  statesLicensed={statesLicensed}
                  currentCompanyName={company?.legalName}
                  onCall={handleCallClick}
                  onMessage={handleChatClick}
                  onVideo={handleVideoClick}
                />
              )
            })}
          </div>
        </div>
      )
    }

    // Companies Tab
    if (activeTab === 'Companies') {
      if (filteredCompanies.length === 0) {
        return (
          <div className="px-6 py-12 text-center">
            <p className="text-gray-500">No companies found matching "{searchQuery}"</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting your search</p>
          </div>
        )
      }

      return (
        <div className="px-6 py-4">
          <div className="grid grid-cols-1 gap-4">
            {filteredCompanies.map(company => {
              const statesLicensed = getCompanyStatesLicensed(company.id)
              const branchCount = getBranchCountByCompany(company.id)
              const mloCount = getMLOCountByCompany(company.id)
              
              return (
                <CompanyCard
                  key={company.id}
                  company={company}
                  statesLicensed={statesLicensed}
                  branchCount={branchCount}
                  mloCount={mloCount}
                />
              )
            })}
          </div>
        </div>
      )
    }

    // Branches Tab
    if (activeTab === 'Branches') {
      if (filteredBranches.length === 0) {
        return (
          <div className="px-6 py-12 text-center">
            <p className="text-gray-500">No branches found matching "{searchQuery}"</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting your search</p>
          </div>
        )
      }

      return (
        <div className="px-6 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredBranches.map(branch => {
              const company = getCompanyById(branch.companyId)
              const manager = branch.branchManagerId ? getMLOById(branch.branchManagerId) : undefined
              const managerName = manager ? `${manager.firstName} ${manager.lastName}` : undefined
              
              return (
                <BranchCard
                  key={branch.id}
                  branch={branch}
                  companyName={company?.legalName}
                  branchManagerName={managerName}
                  mloCount={0} // TODO: Calculate from mock data
                />
              )
            })}
          </div>
        </div>
      )
    }

    // Internal Staff Tab (placeholder)
    if (activeTab === 'Internal') {
      return (
        <div className="px-6 py-12 text-center">
          <p className="text-gray-500">Internal staff management coming soon</p>
          <p className="text-sm text-gray-400 mt-1">This will show your company's internal users</p>
        </div>
      )
    }

    return null
  }

  // Count total entities
  const totalCount = activeTab === 'MLOs' ? filteredMLOs.length :
                     activeTab === 'Companies' ? filteredCompanies.length :
                     activeTab === 'Branches' ? filteredBranches.length : 0

  return (
    <div className="flex h-full">
      {/* Add Contact Modal */}
      <AddContactModal 
        open={showAddContactModal} 
        onOpenChange={setShowAddContactModal}
      />

      {/* Main Content */}
      <div className="flex-1 bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50 overflow-y-auto">
        {/* Header */}
        <div className="border-b border-gray-200 bg-white shadow-sm sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h1 className="text-2xl font-semibold text-[#001A5B] flex items-center">
                  <span className="w-1 h-8 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                  Contacts
                </h1>
                <p className="text-sm text-gray-500 ml-4">{totalCount} {activeTab.toLowerCase()}</p>
              </div>
              <div className="flex space-x-2">
                <Button 
                  className="px-4 border-2 border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
                  variant="outline"
                  onClick={() => setShowAddContactModal(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  <span>Add Contact</span>
                </Button>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="mb-4 space-y-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder={`Search ${activeTab.toLowerCase()} by name, NMLS ID, location...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-[#001A5B]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001A5B]/50 focus:border-transparent transition-all"
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  className={`border-2 transition-all ${
                    hasActiveFilters 
                      ? 'border-[#001A5B] bg-[#001A5B]/5 text-[#001A5B]' 
                      : 'border-[#001A5B]/30 hover:border-[#001A5B]/50'
                  }`}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                  <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showAdvancedFilters ? 'rotate-180' : ''}`} />
                </Button>
                {(hasActiveFilters || searchQuery) && (
                  <Button
                    variant="ghost"
                    onClick={clearAllFilters}
                    className="text-gray-600 hover:text-red-600"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Clear
                  </Button>
                )}
              </div>

              {/* Advanced Filters Panel */}
              {showAdvancedFilters && (
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  {/* MLO Filters */}
                  {activeTab === 'MLOs' && (
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                          value={mloFilters.status}
                          onChange={(e) => setMLOFilters({ ...mloFilters, status: e.target.value as any })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#001A5B]"
                        >
                          <option value="all">All Statuses</option>
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                          <option value="suspended">Suspended</option>
                          <option value="pending">Pending</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Licensed State</label>
                        <select
                          value={mloFilters.state}
                          onChange={(e) => setMLOFilters({ ...mloFilters, state: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#001A5B]"
                        >
                          <option value="all">All States</option>
                          {allStates.map(state => (
                            <option key={state} value={state}>{state}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                        <select
                          value={mloFilters.company}
                          onChange={(e) => setMLOFilters({ ...mloFilters, company: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#001A5B]"
                        >
                          <option value="all">All Companies</option>
                          {mockCompanies.map(company => (
                            <option key={company.id} value={company.id}>{company.legalName}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Company Filters */}
                  {activeTab === 'Companies' && (
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company Type</label>
                        <select
                          value={companyFilters.companyType}
                          onChange={(e) => setCompanyFilters({ ...companyFilters, companyType: e.target.value as any })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#001A5B]"
                        >
                          <option value="all">All Types</option>
                          <option value="imb">Independent Mortgage Bank</option>
                          <option value="community_bank">Community Bank</option>
                          <option value="credit_union">Credit Union</option>
                          <option value="mortgage_broker">Mortgage Broker</option>
                          <option value="national_bank">National Bank</option>
                          <option value="fintech">FinTech Lender</option>
                          <option value="wholesale">Wholesale Lender</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                        <select
                          value={companyFilters.state}
                          onChange={(e) => setCompanyFilters({ ...companyFilters, state: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#001A5B]"
                        >
                          <option value="all">All States</option>
                          {allStates.map(state => (
                            <option key={state} value={state}>{state}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Partnership Status</label>
                        <select
                          value={companyFilters.partnershipStatus}
                          onChange={(e) => setCompanyFilters({ ...companyFilters, partnershipStatus: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#001A5B]"
                        >
                          <option value="all">All Statuses</option>
                          <option value="prospect">Prospect</option>
                          <option value="qualified">Qualified</option>
                          <option value="pilot">Pilot</option>
                          <option value="customer">Customer</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Branch Filters */}
                  {activeTab === 'Branches' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Parent Company</label>
                        <select
                          value={branchFilters.company}
                          onChange={(e) => setBranchFilters({ ...branchFilters, company: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#001A5B]"
                        >
                          <option value="all">All Companies</option>
                          {mockCompanies.map(company => (
                            <option key={company.id} value={company.id}>{company.legalName}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                        <select
                          value={branchFilters.state}
                          onChange={(e) => setBranchFilters({ ...branchFilters, state: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#001A5B]"
                        >
                          <option value="all">All States</option>
                          {allStates.map(state => (
                            <option key={state} value={state}>{state}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="flex space-x-8 overflow-x-auto">
              {(['MLOs', 'Companies', 'Branches', 'Internal'] as ContactTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 text-sm font-medium whitespace-nowrap transition-all ${
                    activeTab === tab
                      ? 'text-[#001A5B] border-b-2 border-[#001A5B]'
                      : 'text-gray-500 hover:text-[#001A5B]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        {renderContent()}
      </div>
    </div>
  )
}