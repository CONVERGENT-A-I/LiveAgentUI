import { mockMLOs, mockCompanies, mockBranches } from '@/data'

/**
 * Validates NMLS ID format
 * NMLS IDs are typically 6-7 digits but can vary
 */
export function isValidNMLSId(nmlsId: string): boolean {
  // Remove any whitespace
  const cleaned = nmlsId.trim()
  
  // Must be numeric
  if (!/^\d+$/.test(cleaned)) {
    return false
  }
  
  // Must be at least 4 digits and no more than 10 digits
  if (cleaned.length < 4 || cleaned.length > 10) {
    return false
  }
  
  return true
}

/**
 * Check if an MLO NMLS ID already exists in the system
 */
export function isMLONMLSIdUnique(nmlsId: string, excludeId?: string): boolean {
  return !mockMLOs.some(mlo => 
    mlo.nmlsId === nmlsId && mlo.id !== excludeId
  )
}

/**
 * Check if a Company NMLS ID already exists in the system
 */
export function isCompanyNMLSIdUnique(nmlsId: string, excludeId?: string): boolean {
  return !mockCompanies.some(company => 
    company.nmlsCompanyId === nmlsId && company.id !== excludeId
  )
}

/**
 * Check if a Branch NMLS ID already exists in the system
 */
export function isBranchNMLSIdUnique(nmlsId: string, excludeId?: string): boolean {
  if (!nmlsId) return true // Branch NMLS ID is optional
  
  return !mockBranches.some(branch => 
    branch.nmlsBranchId === nmlsId && branch.id !== excludeId
  )
}

/**
 * Comprehensive NMLS ID validation with uniqueness check
 */
export interface NMLSValidationResult {
  isValid: boolean
  isUnique: boolean
  error?: string
}

export function validateMLONMLSId(nmlsId: string, excludeId?: string): NMLSValidationResult {
  if (!nmlsId || nmlsId.trim() === '') {
    return {
      isValid: false,
      isUnique: true,
      error: 'NMLS ID is required'
    }
  }

  if (!isValidNMLSId(nmlsId)) {
    return {
      isValid: false,
      isUnique: true,
      error: 'NMLS ID must be 4-10 digits'
    }
  }

  const isUnique = isMLONMLSIdUnique(nmlsId, excludeId)
  if (!isUnique) {
    return {
      isValid: true,
      isUnique: false,
      error: 'This NMLS ID is already registered to another MLO'
    }
  }

  return {
    isValid: true,
    isUnique: true
  }
}

export function validateCompanyNMLSId(nmlsId: string, excludeId?: string): NMLSValidationResult {
  if (!nmlsId || nmlsId.trim() === '') {
    return {
      isValid: false,
      isUnique: true,
      error: 'NMLS Company ID is required'
    }
  }

  if (!isValidNMLSId(nmlsId)) {
    return {
      isValid: false,
      isUnique: true,
      error: 'NMLS Company ID must be 4-10 digits'
    }
  }

  const isUnique = isCompanyNMLSIdUnique(nmlsId, excludeId)
  if (!isUnique) {
    return {
      isValid: true,
      isUnique: false,
      error: 'This NMLS Company ID is already registered'
    }
  }

  return {
    isValid: true,
    isUnique: true
  }
}

export function validateBranchNMLSId(nmlsId: string, excludeId?: string): NMLSValidationResult {
  // Branch NMLS ID is optional
  if (!nmlsId || nmlsId.trim() === '') {
    return {
      isValid: true,
      isUnique: true
    }
  }

  if (!isValidNMLSId(nmlsId)) {
    return {
      isValid: false,
      isUnique: true,
      error: 'NMLS Branch ID must be 4-10 digits'
    }
  }

  const isUnique = isBranchNMLSIdUnique(nmlsId, excludeId)
  if (!isUnique) {
    return {
      isValid: true,
      isUnique: false,
      error: 'This NMLS Branch ID is already registered to another branch'
    }
  }

  return {
    isValid: true,
    isUnique: true
  }
}

/**
 * Format NMLS ID for display (add spacing if needed)
 */
export function formatNMLSId(nmlsId: string): string {
  return nmlsId.trim()
}

/**
 * Check NMLS ID against NMLS Consumer Access API (placeholder for future implementation)
 * This would make a real API call to verify the NMLS ID in the official registry
 */
export async function verifyNMLSIdWithRegistry(
  nmlsId: string,
  type: 'mlo' | 'company' | 'branch'
): Promise<{
  verified: boolean
  data?: any
  error?: string
}> {
  // TODO: Implement actual NMLS Consumer Access API integration
  // For now, return a mock response
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        verified: true,
        data: {
          nmlsId,
          type,
          status: 'active',
          verifiedAt: new Date().toISOString()
        }
      })
    }, 1000)
  })
}
