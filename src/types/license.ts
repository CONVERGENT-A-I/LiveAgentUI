// License Types
// State licenses for both MLOs and Companies

export type LicenseStatus =
  | 'approved' // Active and approved
  | 'approved_inactive' // Approved but inactive
  | 'pending' // Application pending
  | 'denied' // Application denied
  | 'revoked' // License revoked
  | 'suspended' // Temporarily suspended
  | 'expired' // License expired
  | 'surrendered' // Voluntarily surrendered

export type VerificationSource =
  | 'nmls' // NMLS Consumer Access
  | 'state_regulator' // State regulatory authority
  | 'user_supplied' // Manually entered by user
  | 'automated_sync' // Future: automated verification
  | 'other' // Other source

export type IndustryType = 
  | 'mortgage'
  | 'consumer_finance'
  | 'debt_collection'
  | 'money_transmission'
  | 'other'

// US States and Territories
export type USJurisdiction =
  | 'AL' | 'AK' | 'AZ' | 'AR' | 'CA' | 'CO' | 'CT' | 'DE' | 'FL' | 'GA'
  | 'HI' | 'ID' | 'IL' | 'IN' | 'IA' | 'KS' | 'KY' | 'LA' | 'ME' | 'MD'
  | 'MA' | 'MI' | 'MN' | 'MS' | 'MO' | 'MT' | 'NE' | 'NV' | 'NH' | 'NJ'
  | 'NM' | 'NY' | 'NC' | 'ND' | 'OH' | 'OK' | 'OR' | 'PA' | 'RI' | 'SC'
  | 'SD' | 'TN' | 'TX' | 'UT' | 'VT' | 'VA' | 'WA' | 'WV' | 'WI' | 'WY'
  | 'DC' | 'PR' | 'VI' | 'GU' // Territories

// MLO State License
export interface MLOLicense {
  id: string
  
  // Parent MLO
  mloId: string
  
  // Jurisdiction
  state: USJurisdiction
  
  // License Details
  nmlsLicenseNumber: string // State-specific license number
  licenseType: string // State-specific license type/name
  licenseName?: string // Additional license name
  industryType?: IndustryType
  
  // Status
  licenseStatus: LicenseStatus
  statusEffectiveDate?: string
  
  // Dates
  licenseEffectiveDate?: string
  licenseExpirationDate?: string
  renewalDate?: string
  
  // Sponsorship (for MLO licenses)
  sponsoringCompanyId?: string
  sponsoringCompanyNmlsId?: string
  associatedBranchId?: string
  
  // Regulator
  stateRegulator?: string // Regulatory authority
  regulatorWebsite?: string
  
  // Notes
  licenseNotes?: string
  
  // Verification
  lastVerifiedDate: string
  verificationSource: VerificationSource
  verifiedBy?: string // User ID who verified
  
  // Metadata
  createdAt: string
  updatedAt: string
}

// Company State License
export interface CompanyLicense {
  id: string
  
  // Parent Company
  companyId: string
  
  // Jurisdiction
  state: USJurisdiction
  
  // License Details
  nmlsCompanyId: string // Derived from company where applicable
  licenseNumber: string // State license number
  licenseType: string // State-specific license type/name
  licenseName?: string
  industryType?: IndustryType
  
  // Status
  licenseStatus: LicenseStatus
  statusEffectiveDate?: string
  
  // Dates
  effectiveDate?: string
  expirationDate?: string
  renewalDate?: string
  
  // Regulator
  stateRegulator?: string
  regulatorWebsite?: string
  
  // Notes
  licenseNotes?: string
  
  // Verification
  lastVerifiedDate: string
  verificationSource: VerificationSource
  verifiedBy?: string
  
  // Metadata
  createdAt: string
  updatedAt: string
}

// License with related data
export interface MLOLicenseWithRelations extends MLOLicense {
  mloName: string
  mloNmlsId: string
  sponsoringCompanyName?: string
}

export interface CompanyLicenseWithRelations extends CompanyLicense {
  companyName: string
  companyNmlsId: string
}

// License Summary (for displaying counts and statuses)
export interface LicenseSummary {
  totalLicenses: number
  activeLicenses: number
  expiringSoonLicenses: number // Within 60 days
  expiredLicenses: number
  statesLicensed: string[]
}

// Helper type for license status display
export interface LicenseStatusInfo {
  status: LicenseStatus
  color: 'green' | 'yellow' | 'red' | 'gray'
  label: string
  expirationDate?: string
  daysUntilExpiration?: number
}
