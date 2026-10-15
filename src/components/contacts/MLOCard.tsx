'use client'

import { MLO } from '@/types'
import { Phone, MessageSquare, Video, Mail, Building2, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { NMLSIdDisplay } from './NMLSIdDisplay'
import { LicenseStatusBadge } from './LicenseStatusBadge'
import { useRouter } from 'next/navigation'

interface MLOCardProps {
  mlo: MLO
  statesLicensed?: string[]
  currentCompanyName?: string
  onCall?: (mlo: MLO) => void
  onMessage?: (mlo: MLO) => void
  onVideo?: (mlo: MLO) => void
  showActions?: boolean
}

export function MLOCard({ 
  mlo, 
  statesLicensed = [], 
  currentCompanyName,
  onCall,
  onMessage,
  onVideo,
  showActions = true
}: MLOCardProps) {
  const router = useRouter()
  const fullName = [mlo.firstName, mlo.middleName, mlo.lastName, mlo.suffix].filter(Boolean).join(' ')
  const displayName = mlo.preferredName || fullName

  const handleClick = () => {
    router.push(`/contacts/mlo/${mlo.id}`)
  }

  return (
    <div 
      className="bg-white border border-[#E2E7F0] rounded-xl p-4 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer"
      onClick={handleClick}
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <Image
            src={mlo.avatarUrl || 'https://picsum.photos/id/1011/48/48'}
            alt={displayName}
            width={48}
            height={48}
            className="rounded-full"
          />
          {/* Status indicator */}
          <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
            mlo.mloStatus === 'active' ? 'bg-green-500' : 'bg-gray-400'
          }`} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 className="font-semibold text-[#001A5B] text-base">
                {displayName}
              </h3>
              <p className="text-sm text-gray-600">{mlo.jobTitle}</p>
            </div>
            <NMLSIdDisplay nmlsId={mlo.nmlsId} type="mlo" showLabel={false} />
          </div>

          {/* Company and Location */}
          {currentCompanyName && (
            <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
              <Building2 className="h-3.5 w-3.5" />
              <span>{currentCompanyName}</span>
            </div>
          )}

          {/* States Licensed */}
          {statesLicensed.length > 0 && (
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-3.5 w-3.5 text-gray-400" />
              <div className="flex flex-wrap gap-1">
                {statesLicensed.slice(0, 5).map(state => (
                  <span 
                    key={state} 
                    className="px-2 py-0.5 bg-[#001A5B]/5 text-[#001A5B] text-xs rounded border border-[#001A5B]/10 font-medium"
                  >
                    {state}
                  </span>
                ))}
                {statesLicensed.length > 5 && (
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                    +{statesLicensed.length - 5} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Contact Info */}
          <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <div className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              <span className="truncate max-w-[180px]">{mlo.businessEmail}</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              <span>{mlo.businessPhone}</span>
            </div>
          </div>

          {/* Actions */}
          {showActions && (
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8 px-3 hover:bg-[#001A5B]/10 transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  onCall?.(mlo)
                }}
              >
                <Phone className="h-4 w-4 text-[#001A5B]" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8 px-3 hover:bg-[#001A5B]/10 transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  onMessage?.(mlo)
                }}
              >
                <MessageSquare className="h-4 w-4 text-[#001A5B]" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8 px-3 hover:bg-[#001A5B]/10 transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  onVideo?.(mlo)
                }}
              >
                <Video className="h-4 w-4 text-[#001A5B]" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
