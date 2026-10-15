import { MLO } from '@/types/mlo'
import { Company } from '@/types/company'
import { Branch } from '@/types/branch'

/**
 * Unified result type for phone number lookup
 */
export type PhoneLookupResult = 
  | { 
      entityType: 'mlo'
      entity: MLO
      company?: Company
      branch?: Branch
    }
  | { 
      entityType: 'company'
      entity: Company
    }
  | { 
      entityType: 'branch'
      entity: Branch
      company: Company
    }
  | null

/**
 * Normalize phone number for comparison
 * Strips all non-digit characters
 */
export function normalizePhoneNumber(phone: string): string {
  return phone.replace(/\D/g, '')
}

/**
 * Check if two phone numbers match
 */
export function phoneNumbersMatch(phone1: string, phone2: string): boolean {
  const normalized1 = normalizePhoneNumber(phone1)
  const normalized2 = normalizePhoneNumber(phone2)
  
  // Handle US numbers with/without country code
  const stripped1 = normalized1.startsWith('1') ? normalized1.slice(1) : normalized1
  const stripped2 = normalized2.startsWith('1') ? normalized2.slice(1) : normalized2
  
  return stripped1 === stripped2
}

/**
 * Look up a phone number across all NMLS entities
 * Checks MLOs, Companies, and Branches
 */
export function lookupPhoneNumber(
  phoneNumber: string,
  mlos: MLO[],
  companies: Company[],
  branches: Branch[]
): PhoneLookupResult {
  // First, try to find an MLO with this phone number
  const mlo = mlos.find(m => 
    phoneNumbersMatch(m.businessPhone, phoneNumber) ||
    (m.mobilePhone && phoneNumbersMatch(m.mobilePhone, phoneNumber))
  )
  
  if (mlo) {
    // Find associated company and branch
    const company = mlo.currentCompanyId 
      ? companies.find(c => c.id === mlo.currentCompanyId)
      : undefined
    
    const branch = mlo.currentBranchId
      ? branches.find(b => b.id === mlo.currentBranchId)
      : undefined
    
    return {
      entityType: 'mlo',
      entity: mlo,
      company,
      branch
    }
  }
  
  // Try to find a company with this phone number
  const company = companies.find(c => 
    phoneNumbersMatch(c.mainPhone, phoneNumber)
  )
  
  if (company) {
    return {
      entityType: 'company',
      entity: company
    }
  }
  
  // Try to find a branch with this phone number
  const branch = branches.find(b => 
    b.phone && phoneNumbersMatch(b.phone, phoneNumber)
  )
  
  if (branch) {
    const parentCompany = companies.find(c => c.id === branch.companyId)
    
    return {
      entityType: 'branch',
      entity: branch,
      company: parentCompany!
    }
  }
  
  // No match found
  return null
}

/**
 * Format phone number for display
 */
export function formatPhoneNumber(phone: string): string {
  const normalized = normalizePhoneNumber(phone)
  
  // US format: (XXX) XXX-XXXX
  if (normalized.length === 10) {
    return `(${normalized.slice(0, 3)}) ${normalized.slice(3, 6)}-${normalized.slice(6)}`
  }
  
  // US with country code: +1 (XXX) XXX-XXXX
  if (normalized.length === 11 && normalized.startsWith('1')) {
    return `+1 (${normalized.slice(1, 4)}) ${normalized.slice(4, 7)}-${normalized.slice(7)}`
  }
  
  // Other formats: return as-is with original formatting
  return phone
}
