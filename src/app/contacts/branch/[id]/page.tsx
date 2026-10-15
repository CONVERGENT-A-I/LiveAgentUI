'use client'

import { useState, useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { 
  ArrowLeft, Phone, Mail, Edit, MapPin, Building2, 
  Users, ExternalLink, Calendar
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCallBanner } from '@/contexts/CallBannerContext'

// Import data and components
import { 
  getBranchById, 
  getCompanyById,
  getMLOById,
  mockMLOs,
  mockMLOLicenses,
  getMLODisplayName
} from '@/data'
import { NMLSIdDisplay } from '@/components/contacts/NMLSIdDisplay'
import { MLOCard } from '@/components/contacts/MLOCard'

type TabType = 'overview' | 'mlos' | 'activity'

export default function BranchDetailPage() {
  const params = useParams()
  const router = useRouter()
  const branchId = params.id as string
  
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  
  const { setShowCallBanner, setPhoneNumber } = useCallBanner()

  // Get branch data
  const branch = useMemo(() => getBranchById(branchId), [branchId])
  
  if (!branch) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Branch Not Found</h2>
          <p className="text-gray-600 mb-4">The branch you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/contacts')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Contacts
          </Button>
        </div>
      </div>
    )
  }

  // Get related data
  const parentCompany = getCompanyById(branch.companyId)
  const branchManager = branch.branchManagerId ? getMLOById(branch.branchManagerId) : undefined
  const branchMLOs = mockMLOs.filter(mlo => mlo.currentBranchId === branchId)

  const handleEdit = () => {
    // TODO: Open edit modal
    console.log('Edit branch:', branchId)
  }

  const handleCall = () => {
    if (!branch.phone) return
    setPhoneNumber(branch.phone)
    setShowCallBanner(true, {
      name: branch.branchName,
      phoneNumber: branch.phone,
      callType: 'Outgoing Voice Call',
      via: 'Branch Line'
    })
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

          {/* Branch Header Info */}
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-[#001A5B] to-[#000d2e] flex items-center justify-center text-white shadow-lg">
                <Building2 className="h-10 w-10" />
              </div>

              {/* Info */}
              <div>
                <h1 className="text-2xl font-semibold text-[#001A5B] mb-1">
                  {branch.branchName}
                </h1>
                {parentCompany && (
                  <button
                    onClick={() => router.push(`/contacts/company/${parentCompany.id}`)}
                    className="text-gray-600 hover:text-[#001A5B] mb-2 flex items-center gap-1"
                  >
                    {parentCompany.legalName}
                    <ExternalLink className="h-3 w-3" />
                  </button>
                )}
                
                <div className="flex items-center gap-2 flex-wrap">
                  {branch.nmlsBranchId && (
                    <NMLSIdDisplay nmlsId={branch.nmlsBranchId} type="branch" />
                  )}
                  <Badge variant="outline" className="text-xs">
                    {branchMLOs.length} MLO{branchMLOs.length !== 1 ? 's' : ''}
                  </Badge>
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
            {(['overview', 'mlos', 'activity'] as TabType[]).map((tab) => (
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
              {/* Branch Address */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Branch Location
                </h3>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-[#001A5B]" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{branch.address.street}</p>
                    {branch.address.street2 && (
                      <p className="text-gray-700">{branch.address.street2}</p>
                    )}
                    <p className="text-gray-700">
                      {branch.address.city}, {branch.address.state} {branch.address.zipCode}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${branch.address.street} ${branch.address.city} ${branch.address.state} ${branch.address.zipCode}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#001A5B] hover:underline flex items-center gap-1 mt-2"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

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
                      <p className="text-sm text-gray-500">Branch Phone</p>
                      <p className="font-medium text-gray-900">{branch.phone}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Branch Manager */}
              {branchManager && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
                    <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                    Branch Manager
                  </h3>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#001A5B] to-[#000d2e] flex items-center justify-center text-white text-xl font-semibold">
                      {branchManager.firstName[0]}{branchManager.lastName[0]}
                    </div>
                    <div className="flex-1">
                      <button
                        onClick={() => router.push(`/contacts/mlo/${branchManager.id}`)}
                        className="font-semibold text-gray-900 hover:text-[#001A5B] text-lg flex items-center gap-1"
                      >
                        {getMLODisplayName(branchManager)}
                        <ExternalLink className="h-4 w-4" />
                      </button>
                      <p className="text-gray-600">{branchManager.jobTitle}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <NMLSIdDisplay nmlsId={branchManager.nmlsId} type="mlo" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setPhoneNumber(branchManager.businessPhone)
                          setShowCallBanner(true, {
                            name: getMLODisplayName(branchManager),
                            phoneNumber: branchManager.businessPhone,
                            callType: 'Outgoing Voice Call',
                            via: branchManager.jobTitle
                          })
                        }}
                        className="border-2 border-[#001A5B]/30 hover:border-[#001A5B]"
                      >
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.location.href = `mailto:${branchManager.businessEmail}`}
                        className="border-2 border-[#001A5B]/30 hover:border-[#001A5B]"
                      >
                        <Mail className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Branch Stats */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Branch Statistics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <Users className="h-8 w-8 text-[#001A5B] mx-auto mb-2" />
                    <p className="text-3xl font-bold text-[#001A5B]">{branchMLOs.length}</p>
                    <p className="text-sm text-blue-600 mt-1">Total MLOs</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                    <Users className="h-8 w-8 text-green-700 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-green-700">
                      {branchMLOs.filter(mlo => mlo.mloStatus === 'active').length}
                    </p>
                    <p className="text-sm text-green-600 mt-1">Active MLOs</p>
                  </div>
                </div>
                {branchMLOs.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab('mlos')}
                    className="w-full mt-4 border-2 border-[#001A5B]/30 hover:border-[#001A5B] hover:bg-[#001A5B]/5"
                  >
                    View All MLOs
                  </Button>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Parent Company */}
              {parentCompany && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                    Parent Company
                  </h3>
                  <button
                    onClick={() => router.push(`/contacts/company/${parentCompany.id}`)}
                    className="w-full text-left group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 group-hover:text-[#001A5B]">
                          {parentCompany.legalName}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {parentCompany.headquartersAddress.city}, {parentCompany.headquartersAddress.state}
                        </p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-[#001A5B]" />
                    </div>
                  </button>
                </div>
              )}

              {/* Branch Type */}
              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-2 border-gray-200 hover:border-[#001A5B] hover:bg-[#001A5B]/5"
                    onClick={handleCall}
                    disabled={!branch.phone}
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Branch
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-2 border-gray-200 hover:border-[#001A5B] hover:bg-[#001A5B]/5"
                    onClick={() => {
                      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${branch.address.street} ${branch.address.city} ${branch.address.state} ${branch.address.zipCode}`
                      )}`
                      window.open(mapsUrl, '_blank')
                    }}
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Get Directions
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MLOs Tab */}
        {activeTab === 'mlos' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-[#001A5B] mb-2">
                Branch MLOs ({branchMLOs.length})
              </h2>
              <p className="text-gray-600">
                All mortgage loan originators working at {branch.branchName}
              </p>
            </div>
            {branchMLOs.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No MLOs</h3>
                <p className="text-gray-600">No MLOs are currently assigned to this branch.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {branchMLOs.map(mlo => (
                  <MLOCard
                    key={mlo.id}
                    mlo={mlo}
                    statesLicensed={mockMLOLicenses
                      .filter(l => l.mloId === mlo.id)
                      .map(l => l.state)}
                    currentCompanyName={parentCompany?.legalName}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Activity Timeline</h3>
            <p className="text-gray-600">
              Activity tracking coming soon. This will show branch updates, MLO changes, and other events.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
