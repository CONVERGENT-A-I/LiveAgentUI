import { MLOEmployment } from '@/types'

// Mock Employment History - Tracks MLO career movements
export const mockEmploymentHistory: MLOEmployment[] = [
  // Adam Loos (mlo-1) - Current at First National
  {
    id: 'emp-1',
    mloId: 'mlo-1',
    companyId: 'comp-1',
    companyNmlsId: '123456',
    branchId: 'branch-1',
    position: 'Senior Loan Officer',
    title: 'Senior Loan Officer',
    employmentStartDate: '2021-01-15',
    isCurrentEmployer: true,
    businessAddress: {
      street: '1500 Financial Plaza',
      city: 'Charlotte',
      state: 'NC',
      zipCode: '28202'
    },
    businessPhone: '+1 (555) 100-1100',
    workEmail: 'aloos@firstnationalmortgage.com',
    createdAt: '2021-01-15T09:00:00Z',
    updatedAt: '2024-10-01T14:30:00Z'
  },

  // Emily Watson (mlo-2) - Has previous employment at another company
  {
    id: 'emp-2',
    mloId: 'mlo-2',
    companyId: 'comp-1',
    companyNmlsId: '123456',
    branchId: 'branch-1',
    position: 'Branch Manager',
    title: 'Branch Manager',
    employmentStartDate: '2022-06-01',
    isCurrentEmployer: true,
    businessPhone: '+1 (555) 100-1101',
    workEmail: 'ewatson@firstnationalmortgage.com',
    createdAt: '2022-06-01T10:00:00Z',
    updatedAt: '2024-09-28T11:15:00Z'
  },
  {
    id: 'emp-2-prev',
    mloId: 'mlo-2',
    companyId: 'comp-3', // Previous: Hometown Community Bank
    companyNmlsId: '345678',
    position: 'Loan Officer',
    title: 'Loan Officer',
    employmentStartDate: '2019-03-20',
    employmentEndDate: '2022-05-31',
    isCurrentEmployer: false,
    separationReason: 'Career advancement opportunity',
    separationType: 'voluntary',
    notes: 'Left for branch manager position at First National',
    createdAt: '2019-03-20T10:00:00Z',
    updatedAt: '2022-05-31T17:00:00Z'
  },

  // Brandon Moore (mlo-13) - Has worked at two previous companies
  {
    id: 'emp-13',
    mloId: 'mlo-13',
    companyId: 'comp-5',
    companyNmlsId: '567890',
    branchId: 'branch-11',
    position: 'Branch Manager',
    title: 'Branch Manager',
    employmentStartDate: '2020-08-15',
    isCurrentEmployer: true,
    businessPhone: '+1 (555) 500-5100',
    workEmail: 'bmoore@capitallendinggroup.com',
    createdAt: '2020-08-15T11:00:00Z',
    updatedAt: '2024-10-01T15:20:00Z'
  },
  {
    id: 'emp-13-prev1',
    mloId: 'mlo-13',
    companyId: 'comp-4', // Previous: Prime Mortgage Solutions
    companyNmlsId: '456789',
    position: 'Senior Loan Officer',
    title: 'Senior Loan Officer',
    employmentStartDate: '2018-01-10',
    employmentEndDate: '2020-08-01',
    isCurrentEmployer: false,
    separationReason: 'Better compensation package',
    separationType: 'voluntary',
    notes: 'Recruited by Capital Lending for branch manager role',
    createdAt: '2018-01-10T09:00:00Z',
    updatedAt: '2020-08-01T17:00:00Z'
  },
  {
    id: 'emp-13-prev2',
    mloId: 'mlo-13',
    companyId: 'comp-3', // Earlier: Hometown Community Bank
    companyNmlsId: '345678',
    position: 'Loan Officer',
    title: 'Loan Officer',
    employmentStartDate: '2015-06-01',
    employmentEndDate: '2017-12-31',
    isCurrentEmployer: false,
    separationReason: 'Relocation',
    separationType: 'voluntary',
    notes: 'Started career here after licensing',
    createdAt: '2015-06-01T08:30:00Z',
    updatedAt: '2017-12-31T17:00:00Z'
  },

  // Ashley Taylor (mlo-10) - Founder/Owner, no previous employment
  {
    id: 'emp-10',
    mloId: 'mlo-10',
    companyId: 'comp-4',
    companyNmlsId: '456789',
    branchId: 'branch-8',
    position: 'Branch Manager / Owner',
    title: 'Branch Manager',
    employmentStartDate: '2018-11-05', // Company founding date
    isCurrentEmployer: true,
    businessPhone: '+1 (555) 400-4100',
    workEmail: 'ataylor@primemortgagesolutions.com',
    notes: 'Founder and owner of Prime Mortgage Solutions',
    createdAt: '2018-11-05T10:00:00Z',
    updatedAt: '2024-10-02T13:30:00Z'
  },

  // David Harris (mlo-17) - New employee at FinTech startup
  {
    id: 'emp-17',
    mloId: 'mlo-17',
    companyId: 'comp-8',
    companyNmlsId: '890123',
    branchId: 'branch-14',
    position: 'Loan Officer',
    title: 'Loan Officer',
    employmentStartDate: '2023-08-01',
    isCurrentEmployer: true,
    businessPhone: '+1 (555) 800-8100',
    workEmail: 'dharris@fastclosemortgage.com',
    notes: 'Joined during company expansion',
    createdAt: '2023-08-01T10:00:00Z',
    updatedAt: '2024-10-03T11:15:00Z'
  },

  // Michelle Clark (mlo-18) - Inactive, ended employment in 2024
  {
    id: 'emp-18',
    mloId: 'mlo-18',
    companyId: 'comp-7', // Was at Velocity Mortgage Partners
    companyNmlsId: '789012',
    position: 'Loan Officer',
    title: 'Loan Officer',
    employmentStartDate: '2020-05-12',
    employmentEndDate: '2024-03-15',
    isCurrentEmployer: false,
    separationReason: 'Career change',
    separationType: 'voluntary',
    notes: 'Left mortgage industry, license allowed to expire',
    createdAt: '2020-05-12T09:00:00Z',
    updatedAt: '2024-03-15T17:00:00Z'
  },

  // Additional current employment records for other MLOs
  {
    id: 'emp-3',
    mloId: 'mlo-3',
    companyId: 'comp-1',
    companyNmlsId: '123456',
    branchId: 'branch-2',
    position: 'Branch Manager',
    title: 'Branch Manager',
    employmentStartDate: '2021-06-10',
    isCurrentEmployer: true,
    createdAt: '2021-06-10T08:30:00Z',
    updatedAt: '2024-09-25T16:20:00Z'
  },
  {
    id: 'emp-4',
    mloId: 'mlo-4',
    companyId: 'comp-1',
    companyNmlsId: '123456',
    branchId: 'branch-2',
    position: 'Loan Officer',
    title: 'Loan Officer',
    employmentStartDate: '2021-08-15',
    isCurrentEmployer: true,
    createdAt: '2021-08-15T11:00:00Z',
    updatedAt: '2024-09-20T13:45:00Z'
  },
  {
    id: 'emp-5',
    mloId: 'mlo-5',
    companyId: 'comp-1',
    companyNmlsId: '123456',
    branchId: 'branch-3',
    position: 'Branch Manager',
    title: 'Branch Manager',
    employmentStartDate: '2021-10-22',
    isCurrentEmployer: true,
    createdAt: '2021-10-22T09:30:00Z',
    updatedAt: '2024-09-15T15:10:00Z'
  },
  {
    id: 'emp-6',
    mloId: 'mlo-6',
    companyId: 'comp-2',
    companyNmlsId: '234567',
    branchId: 'branch-4',
    position: 'Mortgage Lending Officer',
    title: 'Mortgage Lending Officer',
    employmentStartDate: '2021-04-12',
    isCurrentEmployer: true,
    createdAt: '2021-04-12T10:15:00Z',
    updatedAt: '2024-09-18T12:30:00Z'
  },
  {
    id: 'emp-7',
    mloId: 'mlo-7',
    companyId: 'comp-2',
    companyNmlsId: '234567',
    branchId: 'branch-5',
    position: 'Home Loan Specialist',
    title: 'Home Loan Specialist',
    employmentStartDate: '2021-07-20',
    isCurrentEmployer: true,
    createdAt: '2021-07-20T11:45:00Z',
    updatedAt: '2024-09-12T14:20:00Z'
  },
  {
    id: 'emp-8',
    mloId: 'mlo-8',
    companyId: 'comp-3',
    companyNmlsId: '345678',
    branchId: 'branch-6',
    position: 'Senior Loan Officer',
    title: 'Senior Loan Officer',
    employmentStartDate: '2021-02-15',
    isCurrentEmployer: true,
    createdAt: '2021-02-15T08:00:00Z',
    updatedAt: '2024-09-28T10:15:00Z'
  },
  {
    id: 'emp-9',
    mloId: 'mlo-9',
    companyId: 'comp-3',
    companyNmlsId: '345678',
    branchId: 'branch-7',
    position: 'Loan Officer',
    title: 'Loan Officer',
    employmentStartDate: '2021-05-28',
    isCurrentEmployer: true,
    createdAt: '2021-05-28T09:30:00Z',
    updatedAt: '2024-09-22T11:45:00Z'
  },
  {
    id: 'emp-14',
    mloId: 'mlo-14',
    companyId: 'comp-5',
    companyNmlsId: '567890',
    branchId: 'branch-12',
    position: 'Branch Manager',
    title: 'Branch Manager',
    employmentStartDate: '2021-01-22',
    isCurrentEmployer: true,
    createdAt: '2021-01-22T09:45:00Z',
    updatedAt: '2024-09-22T12:10:00Z'
  },
  {
    id: 'emp-15',
    mloId: 'mlo-15',
    companyId: 'comp-5',
    companyNmlsId: '567890',
    branchId: 'branch-13',
    position: 'Branch Manager',
    title: 'Branch Manager',
    employmentStartDate: '2021-04-15',
    isCurrentEmployer: true,
    createdAt: '2021-04-15T10:20:00Z',
    updatedAt: '2024-09-30T14:45:00Z'
  }
]

// Helper functions
export function getMLOEmploymentHistory(mloId: string): MLOEmployment[] {
  return mockEmploymentHistory
    .filter(e => e.mloId === mloId)
    .sort((a, b) => new Date(b.employmentStartDate).getTime() - new Date(a.employmentStartDate).getTime())
}

export function getCurrentEmployment(mloId: string): MLOEmployment | undefined {
  return mockEmploymentHistory.find(e => e.mloId === mloId && e.isCurrentEmployer)
}

export function getCompanyEmployees(companyId: string): MLOEmployment[] {
  return mockEmploymentHistory.filter(e => e.companyId === companyId && e.isCurrentEmployer)
}

export function getBranchEmployees(branchId: string): MLOEmployment[] {
  return mockEmploymentHistory.filter(e => e.branchId === branchId && e.isCurrentEmployer)
}

// Calculate years of service
export function calculateYearsOfService(employment: MLOEmployment): number {
  const startDate = new Date(employment.employmentStartDate)
  const endDate = employment.employmentEndDate ? new Date(employment.employmentEndDate) : new Date()
  const years = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
  return Math.round(years * 10) / 10
}

// Calculate total years of experience for an MLO
export function calculateTotalExperience(mloId: string): number {
  const history = getMLOEmploymentHistory(mloId)
  let totalDays = 0
  
  history.forEach(emp => {
    const startDate = new Date(emp.employmentStartDate)
    const endDate = emp.employmentEndDate ? new Date(emp.employmentEndDate) : new Date()
    const days = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
    totalDays += days
  })
  
  const years = totalDays / 365.25
  return Math.round(years * 10) / 10
}
