import { useMemo } from 'react'
import type { MLOLicense, CompanyLicense, LicenseStatus } from '@/types'

type StateLicense = MLOLicense | CompanyLicense

export interface LicenseStatusSummary {
  total: number
  active: number
  expiring: number
  expired: number
  pending: number
  suspended: number
  revoked: number
  hasIssues: boolean
  hasExpiringSoon: boolean
  overallStatus: 'healthy' | 'warning' | 'critical'
  statusMessage: string
}

/**
 * Helper to get expiration date from either license type
 */
function getExpirationDate(license: StateLicense): string | undefined {
  if ('licenseExpirationDate' in license) {
    return (license as MLOLicense).licenseExpirationDate
  }
  return (license as CompanyLicense).expirationDate
}

export function useLicenseStatus(licenses: StateLicense[]): LicenseStatusSummary {
  return useMemo(() => {
    const now = new Date()
    
    // Count by status
    const statusCounts = {
      total: licenses.length,
      active: 0,
      expiring: 0,
      expired: 0,
      pending: 0,
      suspended: 0,
      revoked: 0
    }

    licenses.forEach(license => {
      const status = license.licenseStatus
      const expirationDate = getExpirationDate(license)

      if (status === 'approved') {
        statusCounts.active++
        
        // Check if expiring soon (within 90 days)
        if (expirationDate) {
          const expDate = new Date(expirationDate)
          const daysUntilExpiration = Math.floor(
            (expDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
          )
          
          if (daysUntilExpiration <= 90 && daysUntilExpiration > 0) {
            statusCounts.expiring++
          } else if (daysUntilExpiration <= 0) {
            statusCounts.expired++
            statusCounts.active-- // Don't count as active if expired
          }
        }
      } else if (status === 'expired') {
        statusCounts.expired++
      } else if (status === 'pending') {
        statusCounts.pending++
      } else if (status === 'suspended') {
        statusCounts.suspended++
      } else if (status === 'revoked') {
        statusCounts.revoked++
      }
    })

    // Determine overall health
    const hasIssues = statusCounts.expired > 0 || statusCounts.suspended > 0 || statusCounts.revoked > 0
    const hasExpiringSoon = statusCounts.expiring > 0
    
    let overallStatus: 'healthy' | 'warning' | 'critical' = 'healthy'
    let statusMessage = 'All licenses are in good standing'

    if (statusCounts.revoked > 0 || statusCounts.expired > 0) {
      overallStatus = 'critical'
      statusMessage = `${statusCounts.expired + statusCounts.revoked} license(s) require immediate attention`
    } else if (statusCounts.suspended > 0) {
      overallStatus = 'critical'
      statusMessage = `${statusCounts.suspended} license(s) suspended`
    } else if (statusCounts.expiring > 0) {
      overallStatus = 'warning'
      statusMessage = `${statusCounts.expiring} license(s) expiring within 90 days`
    } else if (statusCounts.pending > 0) {
      overallStatus = 'warning'
      statusMessage = `${statusCounts.pending} license(s) pending approval`
    }

    return {
      ...statusCounts,
      hasIssues,
      hasExpiringSoon,
      overallStatus,
      statusMessage
    }
  }, [licenses])
}

/**
 * Get license status color for UI elements
 */
export function getLicenseStatusColor(status: LicenseStatus): {
  bg: string
  text: string
  border: string
  dot: string
} {
  switch (status) {
    case 'approved':
      return {
        bg: 'bg-green-100',
        text: 'text-green-800',
        border: 'border-green-200',
        dot: 'bg-green-500'
      }
    case 'pending':
      return {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        border: 'border-yellow-200',
        dot: 'bg-yellow-500'
      }
    case 'expired':
      return {
        bg: 'bg-red-100',
        text: 'text-red-800',
        border: 'border-red-200',
        dot: 'bg-red-500'
      }
    case 'suspended':
      return {
        bg: 'bg-orange-100',
        text: 'text-orange-800',
        border: 'border-orange-200',
        dot: 'bg-orange-500'
      }
    case 'revoked':
      return {
        bg: 'bg-red-100',
        text: 'text-red-800',
        border: 'border-red-200',
        dot: 'bg-red-600'
      }
    case 'denied':
      return {
        bg: 'bg-gray-100',
        text: 'text-gray-800',
        border: 'border-gray-200',
        dot: 'bg-gray-500'
      }
    default:
      return {
        bg: 'bg-gray-100',
        text: 'text-gray-800',
        border: 'border-gray-200',
        dot: 'bg-gray-400'
      }
  }
}

/**
 * Get days until license expiration
 */
export function getDaysUntilExpiration(expirationDate: string): number {
  const now = new Date()
  const expiration = new Date(expirationDate)
  return Math.floor((expiration.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
}

/**
 * Check if a license is expiring soon (within 90 days)
 */
export function isLicenseExpiringSoon(license: StateLicense): boolean {
  if (license.licenseStatus !== 'approved') return false
  const expirationDate = getExpirationDate(license)
  if (!expirationDate) return false
  const days = getDaysUntilExpiration(expirationDate)
  return days <= 90 && days > 0
}

/**
 * Check if a license is expired
 */
export function isLicenseExpired(license: StateLicense): boolean {
  if (license.licenseStatus === 'expired') return true
  const expirationDate = getExpirationDate(license)
  if (!expirationDate) return false
  const days = getDaysUntilExpiration(expirationDate)
  return days <= 0
}

/**
 * Get a human-readable license status message
 */
export function getLicenseStatusMessage(license: StateLicense): string {
  if (license.licenseStatus !== 'approved') {
    const statusLabels: Record<LicenseStatus, string> = {
      approved: 'Approved',
      approved_inactive: 'Approved (Inactive)',
      pending: 'Pending approval',
      expired: 'Expired',
      suspended: 'Suspended',
      revoked: 'Revoked',
      denied: 'Denied',
      surrendered: 'Surrendered'
    }
    return statusLabels[license.licenseStatus] || 'Unknown status'
  }

  const expirationDate = getExpirationDate(license)
    
  if (!expirationDate) {
    return 'Active and in good standing'
  }

  const days = getDaysUntilExpiration(expirationDate)
  
  if (days <= 0) {
    return 'Expired'
  } else if (days <= 30) {
    return `Expires in ${days} day${days !== 1 ? 's' : ''} - urgent renewal needed`
  } else if (days <= 90) {
    return `Expires in ${days} days - renewal recommended`
  } else {
    return 'Active and in good standing'
  }
}
