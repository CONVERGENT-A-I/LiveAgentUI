'use client'

import { Branch } from '@/types'
import { Building, MapPin, Phone, User, Users } from 'lucide-react'
import { NMLSIdDisplay } from './NMLSIdDisplay'
import { useRouter } from 'next/navigation'

interface BranchCardProps {
  branch: Branch
  companyName?: string
  branchManagerName?: string
  mloCount?: number
}

export function BranchCard({ 
  branch, 
  companyName,
  branchManagerName,
  mloCount = 0
}: BranchCardProps) {
  const router = useRouter()

  const handleClick = () => {
    router.push(`/contacts/branch/${branch.id}`)
  }

  return (
    <div 
      className="bg-white border border-[#E2E7F0] rounded-xl p-4 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer"
      onClick={handleClick}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="w-10 h-10 bg-gradient-to-br from-[#001A5B]/10 to-[#000d2e]/10 rounded flex items-center justify-center flex-shrink-0">
          <Building className="h-5 w-5 text-[#001A5B]" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 className="font-semibold text-[#001A5B]">
                {branch.branchName}
              </h3>
              {companyName && (
                <p className="text-sm text-gray-500">{companyName}</p>
              )}
            </div>
            {branch.nmlsBranchId && (
              <NMLSIdDisplay nmlsId={branch.nmlsBranchId} type="branch" showLabel={false} />
            )}
          </div>

          {/* Address */}
          <div className="flex items-start gap-1 text-sm text-gray-600 mb-2">
            <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
            <span>
              {branch.address.street}
              {branch.address.street2 && `, ${branch.address.street2}`}
              <br />
              {branch.address.city}, {branch.address.state} {branch.address.zipCode}
            </span>
          </div>

          {/* Manager and Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
            {branchManagerName && (
              <div className="flex items-center gap-1">
                <User className="h-3.5 w-3.5 text-gray-400" />
                <span className="text-xs">{branchManagerName}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-gray-400" />
              <span className="text-xs font-medium">{mloCount}</span>
              <span className="text-xs text-gray-500">MLOs</span>
            </div>
          </div>

          {/* Contact */}
          {branch.phone && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Phone className="h-3 w-3" />
              <span>{branch.phone}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
