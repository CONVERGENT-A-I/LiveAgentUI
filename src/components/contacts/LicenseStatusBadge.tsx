import { Badge } from '@/components/ui/badge'
import { LicenseStatus } from '@/types'
import { CheckCircle2, XCircle, Clock, AlertCircle, Ban, Pause } from 'lucide-react'

interface LicenseStatusBadgeProps {
  status: LicenseStatus
  expirationDate?: string
  showIcon?: boolean
  className?: string
}

const statusConfig: Record<LicenseStatus, {
  label: string
  color: string
  icon: any
}> = {
  approved: {
    label: 'Active',
    color: 'bg-green-100 text-green-700 border-green-300',
    icon: CheckCircle2
  },
  approved_inactive: {
    label: 'Inactive',
    color: 'bg-gray-100 text-gray-700 border-gray-300',
    icon: Pause
  },
  pending: {
    label: 'Pending',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    icon: Clock
  },
  denied: {
    label: 'Denied',
    color: 'bg-red-100 text-red-700 border-red-300',
    icon: XCircle
  },
  revoked: {
    label: 'Revoked',
    color: 'bg-red-100 text-red-700 border-red-300',
    icon: Ban
  },
  suspended: {
    label: 'Suspended',
    color: 'bg-orange-100 text-orange-700 border-orange-300',
    icon: AlertCircle
  },
  expired: {
    label: 'Expired',
    color: 'bg-gray-100 text-gray-600 border-gray-300',
    icon: XCircle
  },
  surrendered: {
    label: 'Surrendered',
    color: 'bg-gray-100 text-gray-600 border-gray-300',
    icon: XCircle
  }
}

// Check if license is expiring soon (within 60 days)
function isExpiringSoon(expirationDate?: string): boolean {
  if (!expirationDate) return false
  const expDate = new Date(expirationDate)
  const today = new Date()
  const daysUntilExpiration = Math.ceil((expDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  return daysUntilExpiration > 0 && daysUntilExpiration <= 60
}

export function LicenseStatusBadge({ 
  status, 
  expirationDate, 
  showIcon = true, 
  className = '' 
}: LicenseStatusBadgeProps) {
  const config = statusConfig[status]
  const Icon = config.icon
  const expiringSoon = isExpiringSoon(expirationDate)
  
  // Override color if expiring soon and currently approved
  const badgeColor = (status === 'approved' && expiringSoon) 
    ? 'bg-yellow-100 text-yellow-700 border-yellow-300' 
    : config.color

  return (
    <Badge 
      variant="outline" 
      className={`text-xs font-semibold inline-flex items-center gap-1 ${badgeColor} ${className}`}
    >
      {showIcon && <Icon className="h-3 w-3" />}
      {expiringSoon && status === 'approved' ? 'Expiring Soon' : config.label}
    </Badge>
  )
}
