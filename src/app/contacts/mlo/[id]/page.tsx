'use client'

import { useState, useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { 
  ArrowLeft, Phone, Mail, MessageSquare, Video, Edit, MapPin, 
  Building2, Briefcase, Award, Calendar, ExternalLink, MoreVertical
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCallBanner } from '@/contexts/CallBannerContext'
import { useChat } from '@/contexts/ChatContext'

// Import data and components
import { 
  getMLOById, 
  getCompanyById, 
  getBranchById,
  mockMLOLicenses,
  mockEmploymentHistory,
  getMLOStatesLicensed,
  getMLOFullName,
  getMLODisplayName
} from '@/data'
import type { MLOStatus } from '@/types'
import { NMLSIdDisplay } from '@/components/contacts/NMLSIdDisplay'
import { StateLicenseManager } from '@/components/contacts/StateLicenseManager'
import { EmploymentHistory } from '@/components/contacts/EmploymentHistory'

type TabType = 'overview' | 'licenses' | 'employment' | 'activity'

export default function MLODetailPage() {
  const params = useParams()
  const router = useRouter()
  const mloId = params.id as string
  
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  
  const { setShowCallBanner, setPhoneNumber } = useCallBanner()
  const { startNewChatWith } = useChat()

  // Get MLO data
  const mlo = useMemo(() => getMLOById(mloId), [mloId])
  
  if (!mlo) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">MLO Not Found</h2>
          <p className="text-gray-600 mb-4">The MLO you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/contacts')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Contacts
          </Button>
        </div>
      </div>
    )
  }

  // Get related data
  const currentCompany = mlo.currentCompanyId 
    ? getCompanyById(mlo.currentCompanyId) 
    : undefined
  const currentBranch = mlo.currentBranchId 
    ? getBranchById(mlo.currentBranchId) 
    : undefined
  
  const mloLicenses = mockMLOLicenses.filter(l => l.mloId === mloId)
  const mloEmploymentHistory = mockEmploymentHistory.filter(e => e.mloId === mloId)
  const currentEmployment = mloEmploymentHistory.find(e => e.isCurrentEmployer)
  const statesLicensed = getMLOStatesLicensed(mloId)
  const mloDisplayName = getMLODisplayName(mlo)

  // Handlers
  const handleCall = () => {
    setPhoneNumber(mlo.businessPhone)
    setShowCallBanner(true, {
      name: mloDisplayName,
      phoneNumber: mlo.businessPhone,
      callType: 'Outgoing Voice Call',
      via: mlo.jobTitle
    })
  }

  const handleMessage = () => {
    startNewChatWith(mloDisplayName)
  }

  const handleVideo = () => {
    router.push('/meeting')
  }

  const getStatusColor = (status: MLOStatus) => {
    switch (status) {
      case 'active': return 'border-green-200 bg-green-50 text-green-700'
      case 'inactive': return 'border-gray-200 bg-gray-50 text-gray-700'
      case 'suspended': return 'border-red-200 bg-red-50 text-red-700'
      case 'pending': return 'border-yellow-200 bg-yellow-50 text-yellow-700'
      default: return 'border-gray-200 bg-gray-50 text-gray-700'
    }
  }

  const handleEdit = () => {
    // TODO: Open edit modal
    console.log('Edit MLO:', mloId)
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

          {/* MLO Header Info */}
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#001A5B] to-[#000d2e] flex items-center justify-center text-white text-2xl font-semibold shadow-lg">
                {mlo.firstName[0]}{mlo.lastName[0]}
              </div>

              {/* Info */}
              <div>
                <h1 className="text-2xl font-semibold text-[#001A5B] mb-1">
                  {mloDisplayName}
                </h1>
                <p className="text-gray-600 mb-2">{mlo.jobTitle}</p>
                
                <div className="flex items-center gap-2 flex-wrap">
                  <NMLSIdDisplay nmlsId={mlo.nmlsId} type="mlo" />
                  <Badge className={`border ${getStatusColor(mlo.mloStatus)}`}>
                    {mlo.mloStatus.charAt(0).toUpperCase() + mlo.mloStatus.slice(1)}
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
              <Button
                variant="outline"
                size="sm"
                onClick={handleMessage}
                className="border-2 border-[#001A5B]/30 hover:border-[#001A5B] hover:bg-[#001A5B]/5"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Message
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleVideo}
                className="border-2 border-[#001A5B]/30 hover:border-[#001A5B] hover:bg-[#001A5B]/5"
              >
                <Video className="h-4 w-4 mr-2" />
                Video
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
            {(['overview', 'licenses', 'employment', 'activity'] as TabType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium whitespace-nowrap transition-all capitalize ${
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
                      <p className="text-sm text-gray-500">Business Phone</p>
                      <p className="font-medium text-gray-900">{mlo.businessPhone}</p>
                    </div>
                  </div>
                  {mlo.mobilePhone && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                        <Phone className="h-5 w-5 text-[#001A5B]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Mobile Phone</p>
                        <p className="font-medium text-gray-900">{mlo.mobilePhone}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-[#001A5B]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Business Email</p>
                      <p className="font-medium text-gray-900">{mlo.businessEmail}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Current Employment */}
              {currentCompany && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
                    <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                    Current Employment
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                        <Building2 className="h-5 w-5 text-[#001A5B]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500">Company</p>
                        <button
                          onClick={() => router.push(`/contacts/company/${currentCompany.id}`)}
                          className="font-medium text-[#001A5B] hover:underline flex items-center gap-1"
                        >
                          {currentCompany.legalName}
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    {currentBranch && (
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                          <MapPin className="h-5 w-5 text-[#001A5B]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-500">Branch</p>
                          <button
                            onClick={() => router.push(`/contacts/branch/${currentBranch.id}`)}
                            className="font-medium text-[#001A5B] hover:underline flex items-center gap-1"
                          >
                            {currentBranch.branchName}
                            <ExternalLink className="h-3 w-3" />
                          </button>
                          <p className="text-sm text-gray-600 mt-1">
                            {currentBranch.address.city}, {currentBranch.address.state}
                          </p>
                        </div>
                      </div>
                    )}
                    {currentEmployment?.employmentStartDate && (
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                          <Calendar className="h-5 w-5 text-[#001A5B]" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Start Date</p>
                          <p className="font-medium text-gray-900">
                            {new Date(currentEmployment.employmentStartDate).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* License Summary */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  License Summary
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-3xl font-bold text-green-700">
                      {mloLicenses.filter(l => l.licenseStatus === 'approved').length}
                    </p>
                    <p className="text-sm text-green-600 mt-1">Active Licenses</p>
                  </div>
                  <div className="text-center p-4 bg-amber-50 rounded-lg border border-amber-200">
                    <p className="text-3xl font-bold text-amber-700">
                      {mloLicenses.filter(l => {
                        if (!l.licenseExpirationDate) return false
                        const days = Math.floor(
                          (new Date(l.licenseExpirationDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                        )
                        return days <= 60 && days > 0
                      }).length}
                    </p>
                    <p className="text-sm text-amber-600 mt-1">Expiring Soon</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-3xl font-bold text-blue-700">{statesLicensed.length}</p>
                    <p className="text-sm text-blue-600 mt-1">States Licensed</p>
                  </div>
                </div>
                <div className="mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab('licenses')}
                    className="w-full border-2 border-[#001A5B]/30 hover:border-[#001A5B] hover:bg-[#001A5B]/5"
                  >
                    View All Licenses
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Legal Name */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  Legal Name
                </h3>
                <p className="text-gray-900 font-medium">
                  {mlo.firstName} {mlo.middleName && `${mlo.middleName} `}{mlo.lastName}
                  {mlo.suffix && `, ${mlo.suffix}`}
                </p>
                {mlo.preferredName && (
                  <p className="text-sm text-gray-500 mt-2">
                    Preferred: {mlo.preferredName}
                  </p>
                )}
              </div>

              {/* States Licensed */}
              {statesLicensed.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                    States Licensed
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {statesLicensed.map(state => (
                      <Badge key={state} variant="outline" className="text-xs">
                        {state}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Stats */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Licenses</span>
                    <span className="font-semibold text-gray-900">{mloLicenses.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Employment Records</span>
                    <span className="font-semibold text-gray-900">{mloEmploymentHistory.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status</span>
                    <Badge className={`${getStatusColor(mlo.mloStatus)} text-xs`}>
                      {mlo.mloStatus.charAt(0).toUpperCase() + mlo.mloStatus.slice(1)}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Licenses Tab */}
        {activeTab === 'licenses' && (
          <StateLicenseManager
            licenses={mloLicenses}
            entityType="mlo"
            entityId={mloId}
            entityName={mloDisplayName}
          />
        )}

        {/* Employment Tab */}
        {activeTab === 'employment' && (
          <EmploymentHistory
            employmentHistory={mloEmploymentHistory}
            currentEmployerId={mlo.currentCompanyId}
          />
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Activity Timeline</h3>
            <p className="text-gray-600">
              Activity tracking coming soon. This will show interactions, license changes, and employment updates.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
