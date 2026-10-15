// Branch Types
// Aligned with NMLS MU3 Branch licensing record requirements

export type BranchLicenseStatus = 
  | 'active'
  | 'inactive'
  | 'pending'
  | 'suspended'
  | 'revoked'

export interface Branch {
  id: string
  
  // Branch Identification
  branchName: string
  nmlsBranchId?: string // NMLS Branch ID (conditional - where applicable)
  
  // Parent Company Relationship
  companyId: string // Required - parent company
  
  // Location
  address: {
    street: string
    street2?: string
    city: string
    state: string
    zipCode: string
    country?: string
  }
  
  // Contact Information
  phone?: string
  website?: string
  
  // Management
  branchManagerId?: string // MLO who manages this branch
  
  // Licensing (where applicable)
  licenseNumber?: string
  licenseStatus?: BranchLicenseStatus
  statusDate?: string
  
  // Trade Name
  tradeName?: string
  
  // Verification
  lastVerifiedDate?: string
  
  // Metadata
  createdAt: string
  updatedAt: string
}

// Derived/Computed fields
export interface BranchWithRelations extends Branch {
  company: {
    id: string
    name: string
    nmlsCompanyId: string
  }
  branchManager?: {
    id: string
    name: string
    nmlsId: string
  }
  mloCount: number
  mlos?: Array<{
    id: string
    name: string
    nmlsId: string
    jobTitle: string
  }>
}

// For display/list views
export interface BranchListItem {
  id: string
  branchName: string
  nmlsBranchId?: string
  companyName: string
  city: string
  state: string
  branchManagerName?: string
  mloCount: number
  licenseStatus?: BranchLicenseStatus
}
