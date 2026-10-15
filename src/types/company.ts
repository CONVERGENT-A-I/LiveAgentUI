// Company/Lender Types
// Aligned with NMLS MU1 Company licensing record requirements

export type CompanyType = 
  | 'imb' // Independent Mortgage Bank
  | 'community_bank' // Community Bank
  | 'credit_union' // Credit Union
  | 'mortgage_broker' // Mortgage Broker
  | 'national_bank' // National Bank
  | 'savings_loan' // Savings & Loan
  | 'cuso' // Credit Union Service Organization
  | 'fintech' // Fintech Mortgage Lender
  | 'correspondent' // Correspondent Lender
  | 'wholesale' // Wholesale Lender
  | 'retail' // Retail Lender
  | 'tpo' // Third Party Originator

export type BusinessChannel = 'retail' | 'wholesale' | 'correspondent' | 'tpo'

export type PartnershipStatus = 
  | 'prospect' 
  | 'qualified' 
  | 'pilot' 
  | 'customer' 
  | 'inactive'
  | 'churned'

export interface Company {
  id: string
  
  // Company Identification
  legalName: string
  dbaName?: string // Doing Business As / Trade Name
  nmlsCompanyId: string // Required for NMLS participants
  
  // Company Classification
  companyType: CompanyType
  
  // Contact Information
  website?: string
  mainPhone: string
  mainEmail?: string
  
  // Addresses
  headquartersAddress: Address
  mailingAddress?: Address // If different from HQ
  
  // Business Information
  businessChannels: BusinessChannel[]
  mortgageProducts?: string[] // Product categories
  
  // Technology Stack (useful for ConvergentAI sales)
  losSystem?: string // Loan Origination System
  crmSystem?: string
  
  // Partnership Information
  partnershipStatus: PartnershipStatus
  
  // Logo
  logoUrl?: string
  
  // Metadata
  createdAt: string
  updatedAt: string
}

// Company Contact Roles
export type CompanyContactRole =
  | 'ceo' // CEO/President
  | 'head_of_mortgage' // Head of Mortgage
  | 'chief_lending_officer' // Chief Lending Officer
  | 'svp_mortgage' // SVP/EVP Mortgage
  | 'national_sales_manager' // National Sales Manager
  | 'retail_production_manager' // Retail Production Manager
  | 'wholesale_executive' // Wholesale/TPO Executive
  | 'operations' // Mortgage Operations
  | 'compliance' // Compliance Officer
  | 'licensing' // Licensing / NMLS Contact
  | 'it_cto' // IT / CIO / CTO
  | 'digital_innovation' // Digital / Innovation
  | 'marketing' // Marketing
  | 'primary_contact' // Primary Company Contact
  | 'consumer_complaint' // Consumer Complaint Contact
  | 'other' // Other

export interface CompanyContact {
  id: string
  companyId: string
  role: CompanyContactRole
  customRoleTitle?: string // If role is 'other'
  
  // Contact Details
  firstName: string
  lastName: string
  title: string
  email: string
  phone: string
  mobilePhone?: string
  
  // Flags
  isPrimary: boolean
  isActive: boolean
  
  // Preferences
  preferredContactMethod?: 'email' | 'phone' | 'mobile'
  
  // Dates
  startDate?: string
  endDate?: string
  
  // Notes
  notes?: string
}

// Address interface
export interface Address {
  street: string
  street2?: string
  city: string
  state: string
  zipCode: string
  country?: string // Default 'USA'
}

// Derived/Computed fields
export interface CompanyWithRelations extends Company {
  branchCount: number
  mloCount: number
  statesLicensed: string[]
  licenseCount: number
  primaryContact?: CompanyContact
  contacts: CompanyContact[]
}

// For display/list views
export interface CompanyListItem {
  id: string
  legalName: string
  dbaName?: string
  nmlsCompanyId: string
  companyType: CompanyType
  headquartersCity: string
  headquartersState: string
  branchCount: number
  mloCount: number
  statesLicensed: string[]
  partnershipStatus: PartnershipStatus
  logoUrl?: string
}
