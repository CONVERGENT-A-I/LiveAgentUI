// MLO (Mortgage Loan Originator) Types
// Aligned with NMLS MU4 Individual MLO licensing record requirements

export type MLOStatus = 'active' | 'inactive' | 'suspended' | 'pending'

export interface MLO {
  id: string
  
  // NMLS Identification
  nmlsId: string // Required - Primary NMLS identifier (unique)
  
  // Legal Name Fields
  firstName: string
  middleName?: string
  lastName: string
  suffix?: string // Jr., Sr., III, etc.
  
  // Display Name
  preferredName?: string // CRM-facing name
  
  // Professional Info
  jobTitle: string // Loan Officer, MLO, Branch Manager, etc.
  mloStatus: MLOStatus
  
  // Contact Information
  businessEmail: string
  businessPhone: string
  mobilePhone?: string
  
  // Current Employment
  currentCompanyId?: string
  currentBranchId?: string
  
  // Convenience Field
  primaryState?: string // Not a substitute for license table
  
  // Avatar/Photo
  avatarUrl?: string
  
  // Metadata
  createdAt: string
  updatedAt: string
}

// Derived/Computed fields (not stored, calculated from relationships)
export interface MLOWithRelations extends MLO {
  currentCompany?: {
    id: string
    name: string
    nmlsCompanyId: string
  }
  currentBranch?: {
    id: string
    name: string
    nmlsBranchId?: string
  }
  statesLicensed: string[] // Derived from MLOLicense records
  licenseCount: number
  activeEmployment?: {
    id: string
    companyId: string
    branchId?: string
    position: string
    title: string
    employmentStartDate: string
  }
}

// For display/list views
export interface MLOListItem {
  id: string
  nmlsId: string
  fullName: string
  jobTitle: string
  currentCompany?: string
  statesLicensed: string[]
  mloStatus: MLOStatus
  avatarUrl?: string
  hasActiveLicenses: boolean
}
