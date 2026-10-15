'use client'

import { Company } from '@/types'
import { Building2, MapPin, Globe, Phone, Users, Building } from 'lucide-react'
import { NMLSIdDisplay } from './NMLSIdDisplay'
import { CompanyTypeBadge } from './CompanyTypeBadge'
import { useRouter } from 'next/navigation'

interface CompanyCardProps {
  company: Company
  branchCount?: number
  mloCount?: number
  statesLicensed?: string[]
}

export function CompanyCard({ 
  company, 
  branchCount = 0, 
  mloCount = 0,
  statesLicensed = []
}: CompanyCardProps) {
  const router = useRouter()

  const handleClick = () => {
    router.push(`/contacts/company/${company.id}`)
  }

  return (
    <div 
      className="bg-white border border-[#E2E7F0] rounded-xl p-5 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer"
      onClick={handleClick}
    >
      <div className="flex items-start gap-4">
        {/* Company Logo/Icon */}
        <div className="w-12 h-12 bg-gradient-to-br from-[#001A5B]/10 to-[#000d2e]/10 rounded-lg flex items-center justify-center flex-shrink-0">
          {company.logoUrl ? (
            <img src={company.logoUrl} alt={company.legalName} className="w-10 h-10 object-contain" />
          ) : (
            <Building2 className="h-6 w-6 text-[#001A5B]" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 className="font-semibold text-[#001A5B] text-lg">
                {company.legalName}
              </h3>
              {company.dbaName && (
                <p className="text-sm text-gray-500">
                  DBA: {company.dbaName}
                </p>
              )}
            </div>
            <CompanyTypeBadge type={company.companyType} />
          </div>

          <div className="flex items-center gap-2 mb-3">
            <NMLSIdDisplay nmlsId={company.nmlsCompanyId} type="company" showLabel={false} />
          </div>

          {/* Location */}
          <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span>
              {company.headquartersAddress.city}, {company.headquartersAddress.state}
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-3 text-sm">
            <div className="flex items-center gap-1 text-gray-600">
              <Building className="h-4 w-4 text-gray-400" />
              <span className="font-medium">{branchCount}</span>
              <span className="text-gray-500">branches</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Users className="h-4 w-4 text-gray-400" />
              <span className="font-medium">{mloCount}</span>
              <span className="text-gray-500">MLOs</span>
            </div>
          </div>

          {/* States Licensed */}
          {statesLicensed.length > 0 && (
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-medium text-gray-500">Licensed in:</span>
              <div className="flex flex-wrap gap-1">
                {statesLicensed.slice(0, 6).map(state => (
                  <span 
                    key={state} 
                    className="px-2 py-0.5 bg-[#001A5B]/5 text-[#001A5B] text-xs rounded border border-[#001A5B]/10 font-medium"
                  >
                    {state}
                  </span>
                ))}
                {statesLicensed.length > 6 && (
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded font-medium">
                    +{statesLicensed.length - 6} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Contact Info */}
          <div className="flex items-center gap-4 text-xs text-gray-500">
            {company.website && (
              <div className="flex items-center gap-1">
                <Globe className="h-3 w-3" />
                <a 
                  href={company.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-[#001A5B] truncate max-w-[200px]"
                  onClick={(e) => e.stopPropagation()}
                >
                  {company.website.replace('https://', '')}
                </a>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              <span>{company.mainPhone}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
