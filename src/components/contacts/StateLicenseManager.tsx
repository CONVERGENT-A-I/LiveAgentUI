'use client'

import { useState } from 'react'
import { Plus, Edit2, Trash2, AlertCircle, CheckCircle, Clock, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AddStateLicenseModal } from './AddStateLicenseModal'
import type { MLOLicense, CompanyLicense, LicenseStatus } from '@/types'

type StateLicense = MLOLicense | CompanyLicense

interface StateLicenseManagerProps {
  licenses: StateLicense[]
  entityType: 'mlo' | 'company'
  entityId: string
  entityName: string
  onAddLicense?: (license: any) => void
  onEditLicense?: (licenseId: string, updates: any) => void
  onDeleteLicense?: (licenseId: string) => void
}

export function StateLicenseManager({
  licenses,
  entityType,
  entityId,
  entityName,
  onAddLicense,
  onEditLicense,
  onDeleteLicense
}: StateLicenseManagerProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [sortBy, setSortBy] = useState<'state' | 'status' | 'expiration'>('state')

  // Helper to safely access license properties
  const getLicenseExpiration = (license: StateLicense): string | undefined => {
    if ('licenseExpirationDate' in license) {
      return (license as MLOLicense).licenseExpirationDate
    }
    return (license as CompanyLicense).expirationDate
  }

  const getLicenseEffectiveDate = (license: StateLicense): string | undefined => {
    if ('licenseEffectiveDate' in license) {
      return (license as MLOLicense).licenseEffectiveDate
    }
    return (license as CompanyLicense).effectiveDate
  }

  // Sort licenses
  const sortedLicenses = [...licenses].sort((a, b) => {
    if (sortBy === 'state') {
      return a.state.localeCompare(b.state)
    } else if (sortBy === 'status') {
      return a.licenseStatus.localeCompare(b.licenseStatus)
    } else {
      const dateA = getLicenseExpiration(a) || ''
      const dateB = getLicenseExpiration(b) || ''
      return dateA.localeCompare(dateB)
    }
  })

  // Group licenses by status
  const licensesByStatus = {
    active: sortedLicenses.filter(l => l.licenseStatus === 'approved'),
    expiring: sortedLicenses.filter(l => {
      const expDate = getLicenseExpiration(l)
      if (l.licenseStatus !== 'approved' || !expDate) return false
      const daysUntilExpiration = Math.floor(
        (new Date(expDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
      )
      return daysUntilExpiration <= 90 && daysUntilExpiration > 0
    }),
    pending: sortedLicenses.filter(l => l.licenseStatus === 'pending'),
    expired: sortedLicenses.filter(l => {
      const expDate = getLicenseExpiration(l)
      return l.licenseStatus === 'expired' || (expDate && new Date(expDate) < new Date())
    }),
    other: sortedLicenses.filter(l => ['suspended', 'revoked', 'denied', 'approved_inactive', 'surrendered'].includes(l.licenseStatus))
  }

  const getStatusIcon = (status: LicenseStatus) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'expired':
      case 'suspended':
      case 'revoked':
      case 'denied':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: LicenseStatus) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'expired':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'suspended':
      case 'revoked':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'denied':
        return 'bg-gray-100 text-gray-800 border-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getDaysUntilExpiration = (expirationDate: string) => {
    return Math.floor((new Date(expirationDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
            State Licenses ({licenses.length})
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            {licensesByStatus.active.length} active, {licensesByStatus.expiring.length} expiring soon, {licensesByStatus.expired.length} expired
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#001A5B]"
          >
            <option value="state">Sort by State</option>
            <option value="status">Sort by Status</option>
            <option value="expiration">Sort by Expiration</option>
          </select>
          <Button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add License
          </Button>
        </div>
      </div>

      {/* Expiring Soon Alert */}
      {licensesByStatus.expiring.length > 0 && (
        <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-amber-900">
              {licensesByStatus.expiring.length} License{licensesByStatus.expiring.length > 1 ? 's' : ''} Expiring Soon
            </h4>
            <p className="text-sm text-amber-700 mt-1">
              The following states have licenses expiring within 90 days: {licensesByStatus.expiring.map(l => l.state).join(', ')}
            </p>
          </div>
        </div>
      )}

      {/* Licenses List */}
      {licenses.length === 0 ? (
        <div className="text-center py-12 px-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <h4 className="text-lg font-medium text-gray-900 mb-2">No State Licenses</h4>
          <p className="text-gray-600 mb-4">
            No state licenses have been added for this {entityType === 'mlo' ? 'MLO' : 'company'} yet.
          </p>
          <Button
            onClick={() => setIsAddModalOpen(true)}
            variant="outline"
            className="border-2 border-[#001A5B] text-[#001A5B] hover:bg-[#001A5B] hover:text-white transition-all"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add First License
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedLicenses.map((license) => {
            const licenseExpiration = getLicenseExpiration(license)
            const licenseEffective = getLicenseEffectiveDate(license)
            const daysUntilExpiration = licenseExpiration ? getDaysUntilExpiration(licenseExpiration) : -1
            const isExpiringSoon = daysUntilExpiration <= 90 && daysUntilExpiration > 0 && license.licenseStatus === 'approved'

            return (
              <div
                key={license.id}
                className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                  isExpiringSoon
                    ? 'bg-amber-50 border-amber-300'
                    : 'bg-white border-gray-200 hover:border-[#001A5B]'
                }`}
              >
                {/* State Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-[#001A5B]">{license.state}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onEditLicense?.(license.id, {})}
                      className="p-1.5 text-gray-500 hover:text-[#001A5B] hover:bg-gray-100 rounded transition-colors"
                      title="Edit license"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDeleteLicense?.(license.id)}
                      className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                      title="Delete license"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* License Number */}
                <div className="mb-3">
                  <p className="text-xs text-gray-500">License Number</p>
                  <p className="text-sm font-mono font-medium text-gray-900">
                    {'nmlsLicenseNumber' in license ? license.nmlsLicenseNumber : license.licenseNumber}
                  </p>
                </div>

                {/* Status Badge */}
                <div className="mb-3">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${getStatusColor(license.licenseStatus)}`}>
                    {getStatusIcon(license.licenseStatus)}
                    {license.licenseStatus.charAt(0).toUpperCase() + license.licenseStatus.slice(1).replace('_', ' ')}
                  </span>
                </div>

                {/* Dates */}
                <div className="space-y-2 text-sm">
                  {licenseEffective && (
                    <div>
                      <span className="text-gray-500">Issued:</span>
                      <span className="ml-2 text-gray-900">{formatDate(licenseEffective)}</span>
                    </div>
                  )}
                  {licenseExpiration && (
                    <div>
                      <span className="text-gray-500">Expires:</span>
                      <span className="ml-2 text-gray-900">{formatDate(licenseExpiration)}</span>
                    </div>
                  )}
                  {isExpiringSoon && (
                    <div className="flex items-center gap-1.5 text-amber-700 font-medium">
                      <AlertCircle className="h-4 w-4" />
                      <span>Expires in {daysUntilExpiration} days</span>
                    </div>
                  )}
                </div>

                {/* Notes Preview */}
                {license.licenseNotes && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500 italic line-clamp-2">{license.licenseNotes}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Add License Modal */}
      <AddStateLicenseModal
        open={isAddModalOpen}
        onOpenChange={setIsAddModalOpen}
        licenseType={entityType}
        entityId={entityId}
        entityName={entityName}
        onSave={onAddLicense}
      />
    </div>
  )
}

// Helper functions
function getDaysUntilExpiration(expirationDate?: string): number {
  if (!expirationDate) return -1
  return Math.floor((new Date(expirationDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
}

function formatDate(dateString?: string): string {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
