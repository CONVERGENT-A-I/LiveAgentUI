import { Branch, BranchWithRelations } from '@/types'

// Mock Branches - Physical locations for companies
export const mockBranches: Branch[] = [
  // First National Mortgage Corporation Branches
  {
    id: 'branch-1',
    branchName: 'Charlotte Headquarters',
    nmlsBranchId: '123456-1',
    companyId: 'comp-1',
    address: {
      street: '1500 Financial Plaza',
      city: 'Charlotte',
      state: 'NC',
      zipCode: '28202',
      country: 'USA'
    },
    phone: '+1 (555) 100-1000',
    website: 'https://firstnationalmortgage.com',
    branchManagerId: 'mlo-1',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-01-15T10:00:00Z',
    updatedAt: '2024-10-01T14:30:00Z'
  },
  {
    id: 'branch-2',
    branchName: 'Raleigh Branch',
    nmlsBranchId: '123456-2',
    companyId: 'comp-1',
    address: {
      street: '4500 Six Forks Road',
      street2: 'Suite 150',
      city: 'Raleigh',
      state: 'NC',
      zipCode: '27609',
      country: 'USA'
    },
    phone: '+1 (555) 101-1000',
    branchManagerId: 'mlo-3',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-06-10T09:00:00Z',
    updatedAt: '2024-09-28T11:20:00Z'
  },
  {
    id: 'branch-3',
    branchName: 'Greensboro Branch',
    nmlsBranchId: '123456-3',
    companyId: 'comp-1',
    address: {
      street: '2400 Battleground Avenue',
      city: 'Greensboro',
      state: 'NC',
      zipCode: '27408',
      country: 'USA'
    },
    phone: '+1 (555) 102-1000',
    branchManagerId: 'mlo-5',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-08-22T10:30:00Z',
    updatedAt: '2024-09-15T15:45:00Z'
  },

  // Community First Credit Union Branches
  {
    id: 'branch-4',
    branchName: 'Madison Main Office',
    nmlsBranchId: '234567-1',
    companyId: 'comp-2',
    address: {
      street: '800 Main Street',
      city: 'Madison',
      state: 'WI',
      zipCode: '53703',
      country: 'USA'
    },
    phone: '+1 (555) 200-2000',
    website: 'https://communityfirstcu.org',
    branchManagerId: 'mlo-6',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-03-20T09:00:00Z',
    updatedAt: '2024-09-15T11:20:00Z'
  },
  {
    id: 'branch-5',
    branchName: 'West Madison Branch',
    nmlsBranchId: '234567-2',
    companyId: 'comp-2',
    address: {
      street: '6500 Watts Road',
      city: 'Madison',
      state: 'WI',
      zipCode: '53719',
      country: 'USA'
    },
    phone: '+1 (555) 201-2000',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-07-15T10:00:00Z',
    updatedAt: '2024-09-10T14:00:00Z'
  },

  // Hometown Community Bank Branches
  {
    id: 'branch-6',
    branchName: 'Des Moines Main Branch',
    nmlsBranchId: '345678-1',
    companyId: 'comp-3',
    address: {
      street: '250 Commerce Drive',
      city: 'Des Moines',
      state: 'IA',
      zipCode: '50309',
      country: 'USA'
    },
    phone: '+1 (555) 300-3000',
    website: 'https://hometownbank.com',
    branchManagerId: 'mlo-8',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-02-10T08:30:00Z',
    updatedAt: '2024-09-28T16:45:00Z'
  },
  {
    id: 'branch-7',
    branchName: 'West Des Moines Branch',
    nmlsBranchId: '345678-2',
    companyId: 'comp-3',
    address: {
      street: '1200 Jordan Creek Parkway',
      city: 'West Des Moines',
      state: 'IA',
      zipCode: '50266',
      country: 'USA'
    },
    phone: '+1 (555) 301-3000',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-05-20T09:15:00Z',
    updatedAt: '2024-09-20T10:30:00Z'
  },

  // Prime Mortgage Solutions Branches
  {
    id: 'branch-8',
    branchName: 'Phoenix Headquarters',
    nmlsBranchId: '456789-1',
    companyId: 'comp-4',
    address: {
      street: '3400 Business Park Lane',
      street2: 'Suite 200',
      city: 'Phoenix',
      state: 'AZ',
      zipCode: '85012',
      country: 'USA'
    },
    phone: '+1 (555) 400-4000',
    website: 'https://primemortgagesolutions.com',
    branchManagerId: 'mlo-10',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2022-11-05T10:15:00Z',
    updatedAt: '2024-10-02T09:30:00Z'
  },
  {
    id: 'branch-9',
    branchName: 'Scottsdale Branch',
    nmlsBranchId: '456789-2',
    companyId: 'comp-4',
    address: {
      street: '7373 N Scottsdale Road',
      street2: 'Suite 100',
      city: 'Scottsdale',
      state: 'AZ',
      zipCode: '85253',
      country: 'USA'
    },
    phone: '+1 (555) 401-4000',
    branchManagerId: 'mlo-11',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-03-12T11:00:00Z',
    updatedAt: '2024-09-25T13:15:00Z'
  },
  {
    id: 'branch-10',
    branchName: 'Tucson Branch',
    nmlsBranchId: '456789-3',
    companyId: 'comp-4',
    address: {
      street: '5210 East Williams Circle',
      city: 'Tucson',
      state: 'AZ',
      zipCode: '85711',
      country: 'USA'
    },
    phone: '+1 (555) 402-4000',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-06-08T09:45:00Z',
    updatedAt: '2024-09-18T16:20:00Z'
  },

  // Capital Lending Group Branches
  {
    id: 'branch-11',
    branchName: 'Sacramento Headquarters',
    nmlsBranchId: '567890-1',
    companyId: 'comp-5',
    address: {
      street: '1200 Capitol Avenue',
      city: 'Sacramento',
      state: 'CA',
      zipCode: '95814',
      country: 'USA'
    },
    phone: '+1 (555) 500-5000',
    website: 'https://capitallendinggroup.com',
    branchManagerId: 'mlo-13',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2022-08-12T11:00:00Z',
    updatedAt: '2024-10-01T15:00:00Z'
  },
  {
    id: 'branch-12',
    branchName: 'San Francisco Branch',
    nmlsBranchId: '567890-2',
    companyId: 'comp-5',
    address: {
      street: '555 California Street',
      street2: '20th Floor',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94104',
      country: 'USA'
    },
    phone: '+1 (555) 501-5000',
    branchManagerId: 'mlo-14',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-01-20T10:30:00Z',
    updatedAt: '2024-09-22T12:45:00Z'
  },
  {
    id: 'branch-13',
    branchName: 'Los Angeles Branch',
    nmlsBranchId: '567890-3',
    companyId: 'comp-5',
    address: {
      street: '1888 Century Park East',
      street2: 'Suite 1900',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90067',
      country: 'USA'
    },
    phone: '+1 (555) 502-5000',
    branchManagerId: 'mlo-15',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-04-10T09:00:00Z',
    updatedAt: '2024-09-30T14:30:00Z'
  },

  // FinTech Home Loans Branch
  {
    id: 'branch-14',
    branchName: 'San Francisco HQ',
    nmlsBranchId: '890123-1',
    companyId: 'comp-8',
    address: {
      street: '100 Innovation Drive',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105',
      country: 'USA'
    },
    phone: '+1 (555) 800-8000',
    website: 'https://fastclosemortgage.com',
    licenseStatus: 'active',
    statusDate: '2024-01-01',
    createdAt: '2023-07-22T13:00:00Z',
    updatedAt: '2024-10-03T10:45:00Z'
  }
]

// Helper function to get branches with relations
export function getBranchesWithRelations(): BranchWithRelations[] {
  // This will be enhanced with actual MLO data
  return mockBranches.map(branch => ({
    ...branch,
    company: {
      id: branch.companyId,
      name: '', // Will be filled from mockCompanies
      nmlsCompanyId: ''
    },
    branchManager: branch.branchManagerId ? {
      id: branch.branchManagerId,
      name: '', // Will be filled from mockMLOs
      nmlsId: ''
    } : undefined,
    mloCount: 0, // Will be calculated from mockMLOs
    mlos: []
  }))
}

// Export specific branch by ID helper
export function getBranchById(id: string): Branch | undefined {
  return mockBranches.find(b => b.id === id)
}

// Get branches for a specific company
export function getCompanyBranches(companyId: string): Branch[] {
  return mockBranches.filter(b => b.companyId === companyId)
}

// Get branch count by company
export function getBranchCountByCompany(companyId: string): number {
  return mockBranches.filter(b => b.companyId === companyId).length
}
