// Employment History Types
// Tracks MLO employment relationships over time

export interface MLOEmployment {
  id: string
  
  // Parent MLO
  mloId: string
  
  // Employer (Company)
  companyId: string
  companyNmlsId?: string // Can be derived from company
  
  // Branch (optional)
  branchId?: string
  branchNmlsId?: string // Can be derived from branch
  
  // Position
  position: string // Job title/role held
  title: string // Official title
  
  // Employment Period
  employmentStartDate: string
  employmentEndDate?: string // Null for current employment
  
  // Current Employer Flag
  isCurrentEmployer: boolean // Only one should be true per MLO
  
  // Contact Info (historical - may differ from current)
  businessAddress?: {
    street: string
    street2?: string
    city: string
    state: string
    zipCode: string
  }
  businessPhone?: string
  workEmail?: string
  
  // Reason for leaving (if applicable)
  separationReason?: string
  separationType?: 'voluntary' | 'involuntary' | 'mutual' | 'other'
  
  // Notes
  notes?: string
  
  // Metadata
  createdAt: string
  updatedAt: string
}

// Employment with related data
export interface MLOEmploymentWithRelations extends MLOEmployment {
  mlo: {
    id: string
    name: string
    nmlsId: string
  }
  company: {
    id: string
    name: string
    nmlsCompanyId: string
    companyType: string
  }
  branch?: {
    id: string
    name: string
    nmlsBranchId?: string
    city: string
    state: string
  }
}

// For timeline display
export interface EmploymentTimelineItem {
  id: string
  companyName: string
  branchName?: string
  position: string
  startDate: string
  endDate?: string
  isCurrent: boolean
  durationMonths: number
  location?: string // city, state
}

// Employment Summary
export interface EmploymentSummary {
  currentEmployer?: {
    companyId: string
    companyName: string
    branchId?: string
    branchName?: string
    position: string
    startDate: string
    yearsOfService: number
  }
  totalEmployers: number
  totalYearsOfExperience: number
  employmentHistory: EmploymentTimelineItem[]
}
