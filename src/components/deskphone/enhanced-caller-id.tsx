'use client'

import { Building2, MapPin, Phone, Mail, Shield, User } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PhoneLookupResult } from '@/utils/phoneNumberLookup'
import { MLOStatus } from '@/types/mlo'
import { BranchLicenseStatus } from '@/types/branch'

interface EnhancedCallerIdProps {
  lookupResult: PhoneLookupResult
  phoneNumber: string
  onCreateContact?: () => void
}

function getMLOStatusColor(status: MLOStatus): string {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800 border-green-300'
    case 'inactive':
      return 'bg-gray-100 text-gray-800 border-gray-300'
    case 'suspended':
      return 'bg-red-100 text-red-800 border-red-300'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300'
  }
}

function getBranchStatusColor(status?: BranchLicenseStatus): string {
  if (!status) return 'bg-gray-100 text-gray-800 border-gray-300'
  
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800 border-green-300'
    case 'inactive':
      return 'bg-gray-100 text-gray-800 border-gray-300'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300'
    case 'suspended':
    case 'revoked':
      return 'bg-red-100 text-red-800 border-red-300'
  }
}

export function EnhancedCallerID({ lookupResult, phoneNumber, onCreateContact }: EnhancedCallerIdProps) {
  // Unknown caller
  if (!lookupResult) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Unknown Caller</p>
            <p className="text-lg font-semibold text-[#001A5B]">{phoneNumber}</p>
          </div>
          {onCreateContact && (
            <Button
              size="sm"
              variant="outline"
              onClick={onCreateContact}
              className="border-[#001A5B]/30 hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 text-[#001A5B]"
            >
              Create Contact
            </Button>
          )}
        </div>
      </div>
    )
  }

  // MLO Caller
  if (lookupResult.entityType === 'mlo') {
    const { entity: mlo, company, branch } = lookupResult
    const fullName = [mlo.firstName, mlo.middleName, mlo.lastName, mlo.suffix]
      .filter(Boolean)
      .join(' ')

    return (
      <div className="rounded-lg border border-[#001A5B]/30 bg-gradient-to-br from-white to-blue-50/30 p-4 shadow-md">
        {/* MLO Header */}
        <div className="mb-3 flex items-start justify-between">
          <div className="flex items-start gap-3">
            {mlo.avatarUrl ? (
              <img
                src={mlo.avatarUrl}
                alt={fullName}
                className="h-12 w-12 rounded-full border-2 border-[#001A5B]/20 object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#001A5B]/20 bg-gradient-to-br from-[#001A5B]/10 to-[#000d2e]/10">
                <User className="h-6 w-6 text-[#001A5B]" />
              </div>
            )}
            <div>
              <p className="font-semibold text-[#001A5B]">{mlo.preferredName || fullName}</p>
              <p className="text-sm text-gray-600">{mlo.jobTitle}</p>
              <div className="mt-1 flex items-center gap-2">
                <Badge className={`${getMLOStatusColor(mlo.mloStatus)} className="text-xs"`}>
                  {mlo.mloStatus.toUpperCase()}
                </Badge>
                <span className="text-xs text-gray-500">NMLS #{mlo.nmlsId}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mb-3 space-y-1 text-sm">
          <div className="flex items-center gap-2 text-gray-700">
            <Phone className="h-3.5 w-3.5 text-[#001A5B]" />
            <span>{mlo.businessPhone}</span>
            {mlo.mobilePhone && (
              <span className="text-gray-400">• Mobile: {mlo.mobilePhone}</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Mail className="h-3.5 w-3.5 text-[#001A5B]" />
            <span>{mlo.businessEmail}</span>
          </div>
        </div>

        {/* Company & Branch Info */}
        {(company || branch) && (
          <div className="space-y-2 border-t border-[#001A5B]/10 pt-3">
            {company && (
              <div className="flex items-start gap-2 text-sm">
                <Building2 className="mt-0.5 h-4 w-4 text-[#001A5B]" />
                <div>
                  <p className="font-medium text-[#001A5B]">{company.legalName}</p>
                  {company.dbaName && (
                    <p className="text-xs text-gray-500">DBA: {company.dbaName}</p>
                  )}
                  <p className="text-xs text-gray-500">NMLS #{company.nmlsCompanyId}</p>
                </div>
              </div>
            )}
            {branch && (
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 text-[#001A5B]" />
                <div>
                  <p className="font-medium text-gray-700">{branch.branchName}</p>
                  <p className="text-xs text-gray-500">
                    {branch.address.city}, {branch.address.state}
                  </p>
                  {branch.nmlsBranchId && (
                    <p className="text-xs text-gray-500">NMLS #{branch.nmlsBranchId}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }

  // Company Caller
  if (lookupResult.entityType === 'company') {
    const company = lookupResult.entity

    return (
      <div className="rounded-lg border border-[#001A5B]/30 bg-gradient-to-br from-white to-purple-50/30 p-4 shadow-md">
        {/* Company Header */}
        <div className="mb-3 flex items-start justify-between">
          <div className="flex items-start gap-3">
            {company.logoUrl ? (
              <img
                src={company.logoUrl}
                alt={company.legalName}
                className="h-12 w-12 rounded-lg border-2 border-[#001A5B]/20 object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-[#001A5B]/20 bg-gradient-to-br from-[#001A5B]/10 to-[#000d2e]/10">
                <Building2 className="h-6 w-6 text-[#001A5B]" />
              </div>
            )}
            <div>
              <p className="font-semibold text-[#001A5B]">{company.legalName}</p>
              {company.dbaName && (
                <p className="text-sm text-gray-600">DBA: {company.dbaName}</p>
              )}
              <div className="mt-1 flex items-center gap-2">
                <Badge className="bg-purple-100 text-purple-800 border-purple-300 text-xs">
                  {company.companyType.replace(/_/g, ' ').toUpperCase()}
                </Badge>
                <span className="text-xs text-gray-500">NMLS #{company.nmlsCompanyId}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mb-3 space-y-1 text-sm">
          <div className="flex items-center gap-2 text-gray-700">
            <Phone className="h-3.5 w-3.5 text-[#001A5B]" />
            <span>{company.mainPhone}</span>
          </div>
          {company.mainEmail && (
            <div className="flex items-center gap-2 text-gray-700">
              <Mail className="h-3.5 w-3.5 text-[#001A5B]" />
              <span>{company.mainEmail}</span>
            </div>
          )}
        </div>

        {/* Headquarters Address */}
        <div className="border-t border-[#001A5B]/10 pt-3">
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="mt-0.5 h-4 w-4 text-[#001A5B]" />
            <div>
              <p className="font-medium text-gray-700">Headquarters</p>
              <p className="text-xs text-gray-600">
                {company.headquartersAddress.street}
                {company.headquartersAddress.street2 && `, ${company.headquartersAddress.street2}`}
              </p>
              <p className="text-xs text-gray-600">
                {company.headquartersAddress.city}, {company.headquartersAddress.state} {company.headquartersAddress.zipCode}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Branch Caller
  if (lookupResult.entityType === 'branch') {
    const { entity: branch, company } = lookupResult

    return (
      <div className="rounded-lg border border-[#001A5B]/30 bg-gradient-to-br from-white to-green-50/30 p-4 shadow-md">
        {/* Branch Header */}
        <div className="mb-3">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-[#001A5B]/20 bg-gradient-to-br from-[#001A5B]/10 to-[#000d2e]/10">
              <MapPin className="h-6 w-6 text-[#001A5B]" />
            </div>
            <div>
              <p className="font-semibold text-[#001A5B]">{branch.branchName}</p>
              {branch.tradeName && (
                <p className="text-sm text-gray-600">DBA: {branch.tradeName}</p>
              )}
              <div className="mt-1 flex items-center gap-2">
                {branch.licenseStatus && (
                  <Badge className={`${getBranchStatusColor(branch.licenseStatus)} text-xs`}>
                    {branch.licenseStatus.toUpperCase()}
                  </Badge>
                )}
                {branch.nmlsBranchId && (
                  <span className="text-xs text-gray-500">NMLS #{branch.nmlsBranchId}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        {branch.phone && (
          <div className="mb-3 space-y-1 text-sm">
            <div className="flex items-center gap-2 text-gray-700">
              <Phone className="h-3.5 w-3.5 text-[#001A5B]" />
              <span>{branch.phone}</span>
            </div>
          </div>
        )}

        {/* Address */}
        <div className="mb-3 border-t border-[#001A5B]/10 pt-3">
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="mt-0.5 h-4 w-4 text-[#001A5B]" />
            <div>
              <p className="text-xs text-gray-600">
                {branch.address.street}
                {branch.address.street2 && `, ${branch.address.street2}`}
              </p>
              <p className="text-xs text-gray-600">
                {branch.address.city}, {branch.address.state} {branch.address.zipCode}
              </p>
            </div>
          </div>
        </div>

        {/* Parent Company */}
        <div className="border-t border-[#001A5B]/10 pt-3">
          <div className="flex items-start gap-2 text-sm">
            <Building2 className="mt-0.5 h-4 w-4 text-[#001A5B]" />
            <div>
              <p className="font-medium text-[#001A5B]">{company.legalName}</p>
              <p className="text-xs text-gray-500">NMLS #{company.nmlsCompanyId}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
