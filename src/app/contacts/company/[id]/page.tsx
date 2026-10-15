'use client'

import { useState, useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { 
  ArrowLeft, Phone, Mail, Globe, Edit, MapPin, Building2, 
  Users, ExternalLink, Briefcase, Award, Calendar, FileText
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

// Import data and components
import { 
  getCompanyById, 
  mockMLOLicenses,
  mockCompanyLicenses,
  mockBranches,
  mockMLOs,
  getCompanyStatesLicensed,
  getBranchCountByCompany,
  getMLOCountByCompany,
  getMLODisplayName,
  getCompanyContacts
} from '@/data'
import { CompanyTypeBadge } from '@/components/contacts/CompanyTypeBadge'
import { NMLSIdDisplay } from '@/components/contacts/NMLSIdDisplay'
import { StateLicenseManager } from '@/components/contacts/StateLicenseManager'
import { BranchCard } from '@/components/contacts/BranchCard'
import { MLOCard } from '@/components/contacts/MLOCard'
import { useCallBanner } from '@/contexts/CallBannerContext'
import { useChat } from '@/contexts/ChatContext'

type TabType = 'overview' | 'licenses' | 'branches' | 'mlos' | 'contacts'

export default function CompanyDetailPage() {
  const params = useParams()
  const router = useRouter()
  const companyId = params.id as string
  
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  
  const { setShowCallBanner, setPhoneNumber } = useCallBanner()
  const { startNewChatWith } = useChat()

  // Get company data
  const company = useMemo(() => getCompanyById(companyId), [companyId])
  
  if (!company) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Company Not Found</h2>
          <p className="text-gray-600 mb-4">The company you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/contacts')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Contacts
          </Button>
        </div>
      </div>
    )
  }

  // Get related data
  const companyLicenses = mockCompanyLicenses.filter(l => l.companyId === companyId)
  const companyBranches = mockBranches.filter(b => b.companyId === companyId)
  const companyMLOs = mockMLOs.filter(mlo => mlo.currentCompanyId === companyId)
  const companyContacts = getCompanyContacts(companyId)
  const statesLicensed = getCompanyStatesLicensed(companyId)
  const branchCount = getBranchCountByCompany(companyId)
  const mloCount = getMLOCountByCompany(companyId)

  const handleEdit = () => {
    // TODO: Open edit modal
    console.log('Edit company:', companyId)
  }

  const handleCall = () => {
    setPhoneNumber(company.mainPhone)
    setShowCallBanner(true, {
      name: company.legalName,
      phoneNumber: company.mainPhone,
      callType: 'Outgoing Voice Call',
      via: 'Main Line'
    })
  }

  const getPartnershipStatusColor = (status: string) => {
    switch (status) {
      case 'customer':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'pilot':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'qualified':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'prospect':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'inactive':
        return 'bg-gray-100 text-gray-800 border-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="px-6 py-4">
          {/* Back Button */}
          <button
            onClick={() => router.push('/contacts')}
            className="flex items-center text-gray-600 hover:text-[#001A5B] mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Contacts
          </button>

          {/* Company Header Info */}
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              {/* Logo */}
              <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-[#001A5B] to-[#000d2e] flex items-center justify-center text-white text-2xl font-semibold shadow-lg">
                {company.legalName.substring(0, 2).toUpperCase()}
              </div>

              {/* Info */}
              <div>
                <h1 className="text-2xl font-semibold text-[#001A5B] mb-1">
                  {company.legalName}
                </h1>
                {company.dbaName && (
                  <p className="text-gray-600 mb-2">DBA: {company.dbaName}</p>
                )}
                
                <div className="flex items-center gap-2 flex-wrap">
                  <NMLSIdDisplay nmlsId={company.nmlsCompanyId} type="company" />
                  <CompanyTypeBadge type={company.companyType} />
                  <Badge className={`border ${getPartnershipStatusColor(company.partnershipStatus)}`}>
                    {company.partnershipStatus.charAt(0).toUpperCase() + company.partnershipStatus.slice(1)}
                  </Badge>
                  {statesLicensed.length > 0 && (
                    <Badge variant="outline" className="text-xs">
                      Licensed in {statesLicensed.length} state{statesLicensed.length > 1 ? 's' : ''}
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCall}
                className="border-2 border-[#001A5B]/30 hover:border-[#001A5B] hover:bg-[#001A5B]/5"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call
              </Button>
              {company.website && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(company.website, '_blank')}
                  className="border-2 border-[#001A5B]/30 hover:border-[#001A5B] hover:bg-[#001A5B]/5"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Website
                </Button>
              )}
              <Button
                size="sm"
                onClick={handleEdit}
                className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-8 mt-6 overflow-x-auto">
            {(['overview', 'licenses', 'branches', 'mlos', 'contacts'] as TabType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium whitespace-nowrap transition-all capitalize ${
                  activeTab === tab
                    ? 'text-[#001A5B] border-b-2 border-[#001A5B]'
                    : 'text-gray-500 hover:text-[#001A5B]'
                }`}
              >
                {tab === 'mlos' ? 'MLOs' : tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Contact Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-[#001A5B]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Main Phone</p>
                      <p className="font-medium text-gray-900">{company.mainPhone}</p>
                    </div>
                  </div>
                  {company.mainEmail && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                        <Mail className="h-5 w-5 text-[#001A5B]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Main Email</p>
                        <p className="font-medium text-gray-900">{company.mainEmail}</p>
                      </div>
                    </div>
                  )}
                  {company.website && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                        <Globe className="h-5 w-5 text-[#001A5B]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Website</p>
                        <a 
                          href={company.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="font-medium text-[#001A5B] hover:underline flex items-center gap-1"
                        >
                          Visit Website
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Headquarters Address */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Headquarters
                </h3>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-[#001A5B]" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{company.headquartersAddress.street}</p>
                    {company.headquartersAddress.street2 && (
                      <p className="text-gray-700">{company.headquartersAddress.street2}</p>
                    )}
                    <p className="text-gray-700">
                      {company.headquartersAddress.city}, {company.headquartersAddress.state} {company.headquartersAddress.zipCode}
                    </p>
                  </div>
                </div>
              </div>

              {/* Business Information */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Business Information
                </h3>
                <div className="space-y-4">
                  {company.businessChannels.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Business Channels</p>
                      <div className="flex flex-wrap gap-2">
                        {company.businessChannels.map(channel => (
                          <Badge key={channel} variant="outline" className="capitalize">
                            {channel}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  {company.mortgageProducts && company.mortgageProducts.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Mortgage Products</p>
                      <div className="flex flex-wrap gap-2">
                        {company.mortgageProducts.map((product, idx) => (
                          <Badge key={idx} variant="outline">
                            {product}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    {company.losSystem && (
                      <div>
                        <p className="text-sm text-gray-500">LOS System</p>
                        <p className="font-medium text-gray-900">{company.losSystem}</p>
                      </div>
                    )}
                    {company.crmSystem && (
                      <div>
                        <p className="text-sm text-gray-500">CRM System</p>
                        <p className="font-medium text-gray-900">{company.crmSystem}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Stats Overview */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
                  <Building2 className="h-8 w-8 text-[#001A5B] mx-auto mb-2" />
                  <p className="text-3xl font-bold text-[#001A5B]">{branchCount}</p>
                  <p className="text-sm text-gray-600 mt-1">Branches</p>
                  <Button
                    variant="link"
                    size="sm"
                    onClick={() => setActiveTab('branches')}
                    className="text-xs text-[#001A5B] mt-2"
                  >
                    View All
                  </Button>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
                  <Users className="h-8 w-8 text-[#001A5B] mx-auto mb-2" />
                  <p className="text-3xl font-bold text-[#001A5B]">{mloCount}</p>
                  <p className="text-sm text-gray-600 mt-1">MLOs</p>
                  <Button
                    variant="link"
                    size="sm"
                    onClick={() => setActiveTab('mlos')}
                    className="text-xs text-[#001A5B] mt-2"
                  >
                    View All
                  </Button>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
                  <Award className="h-8 w-8 text-[#001A5B] mx-auto mb-2" />
                  <p className="text-3xl font-bold text-[#001A5B]">{companyLicenses.length}</p>
                  <p className="text-sm text-gray-600 mt-1">Licenses</p>
                  <Button
                    variant="link"
                    size="sm"
                    onClick={() => setActiveTab('licenses')}
                    className="text-xs text-[#001A5B] mt-2"
                  >
                    View All
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Company Type */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  Company Type
                </h3>
                <CompanyTypeBadge type={company.companyType} />
              </div>

              {/* States Licensed */}
              {statesLicensed.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                    States Licensed
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {statesLicensed.slice(0, 12).map(state => (
                      <Badge key={state} variant="outline" className="text-xs">
                        {state}
                      </Badge>
                    ))}
                    {statesLicensed.length > 12 && (
                      <Badge variant="outline" className="text-xs">
                        +{statesLicensed.length - 12} more
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {/* Company Contacts */}
              {companyContacts.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                    Key Contacts ({companyContacts.length})
                  </h3>
                  <div className="space-y-3">
                    {companyContacts.slice(0, 3).map(contact => (
                      <div key={contact.id} className="pb-3 border-b border-gray-100 last:border-0">
                        <p className="font-medium text-gray-900">{contact.firstName} {contact.lastName}</p>
                        <p className="text-sm text-gray-600">{contact.title}</p>
                        <p className="text-xs text-gray-500 capitalize">{contact.role.replace(/_/g, ' ')}</p>
                      </div>
                    ))}
                  </div>
                  {companyContacts.length > 3 && (
                    <Button
                      variant="link"
                      size="sm"
                      onClick={() => setActiveTab('contacts')}
                      className="text-xs text-[#001A5B] mt-2 w-full"
                    >
                      View All {companyContacts.length} Contacts
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Licenses Tab */}
        {activeTab === 'licenses' && (
          <StateLicenseManager
            licenses={companyLicenses}
            entityType="company"
            entityId={companyId}
            entityName={company.legalName}
          />
        )}

        {/* Branches Tab */}
        {activeTab === 'branches' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-[#001A5B] mb-2">Branches ({companyBranches.length})</h2>
              <p className="text-gray-600">All branch locations for {company.legalName}</p>
            </div>
            {companyBranches.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <Building2 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Branches</h3>
                <p className="text-gray-600">This company doesn't have any branches registered yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {companyBranches.map(branch => (
                  <BranchCard
                    key={branch.id}
                    branch={branch}
                    companyName={company.legalName}
                    mloCount={mockMLOs.filter(mlo => mlo.currentBranchId === branch.id).length}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* MLOs Tab */}
        {activeTab === 'mlos' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-[#001A5B] mb-2">MLOs ({companyMLOs.length})</h2>
              <p className="text-gray-600">All mortgage loan originators employed by {company.legalName}</p>
            </div>
            {companyMLOs.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No MLOs</h3>
                <p className="text-gray-600">No MLOs are currently registered under this company.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {companyMLOs.map(mlo => (
                  <MLOCard
                    key={mlo.id}
                    mlo={mlo}
                    statesLicensed={mockMLOLicenses.filter(l => l.mloId === mlo.id).map(l => l.state)}
                    currentCompanyName={company.legalName}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Contacts Tab */}
        {activeTab === 'contacts' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-[#001A5B] mb-2">
                Company Contacts ({companyContacts.length})
              </h2>
              <p className="text-gray-600">Key contacts and decision makers at {company.legalName}</p>
            </div>
            {companyContacts.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Contacts</h3>
                <p className="text-gray-600">No company contacts have been added yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {companyContacts.map(contact => (
                  <div
                    key={contact.id}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:border-[#001A5B] transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{contact.firstName} {contact.lastName}</h3>
                        <p className="text-gray-600">{contact.title}</p>
                        <Badge variant="outline" className="mt-2 capitalize text-xs">
                          {contact.role.replace('_', ' ')}
                        </Badge>
                      </div>
                      {contact.isPrimary && (
                        <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                          Primary
                        </Badge>
                      )}
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="h-4 w-4" />
                        <a href={`mailto:${contact.email}`} className="hover:text-[#001A5B]">
                          {contact.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="h-4 w-4" />
                        <span>{contact.phone}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
