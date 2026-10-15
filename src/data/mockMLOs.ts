import { MLO, MLOWithRelations } from '@/types'

// Mock MLOs - Mortgage Loan Originators
export const mockMLOs: MLO[] = [
  {
    id: 'mlo-1',
    nmlsId: '1234567',
    firstName: 'Adam',
    lastName: 'Loos',
    jobTitle: 'Senior Loan Officer',
    mloStatus: 'active',
    businessEmail: 'aloos@firstnationalmortgage.com',
    businessPhone: '+1 (555) 100-1100',
    mobilePhone: '+1 (555) 100-1200',
    currentCompanyId: 'comp-1',
    currentBranchId: 'branch-1',
    primaryState: 'NC',
    avatarUrl: 'https://picsum.photos/id/1011/40/40',
    createdAt: '2021-01-15T09:00:00Z',
    updatedAt: '2024-10-01T14:30:00Z'
  },
  {
    id: 'mlo-2',
    nmlsId: '2345678',
    firstName: 'Emily',
    lastName: 'Watson',
    jobTitle: 'Branch Manager',
    mloStatus: 'active',
    businessEmail: 'ewatson@firstnationalmortgage.com',
    businessPhone: '+1 (555) 100-1101',
    mobilePhone: '+1 (555) 100-1201',
    currentCompanyId: 'comp-1',
    currentBranchId: 'branch-1',
    primaryState: 'NC',
    avatarUrl: 'https://picsum.photos/id/1027/40/40',
    createdAt: '2021-03-20T10:00:00Z',
    updatedAt: '2024-09-28T11:15:00Z'
  },
  {
    id: 'mlo-3',
    nmlsId: '3456789',
    firstName: 'Michael',
    lastName: 'Rodriguez',
    jobTitle: 'Branch Manager',
    mloStatus: 'active',
    businessEmail: 'mrodriguez@firstnationalmortgage.com',
    businessPhone: '+1 (555) 101-1100',
    mobilePhone: '+1 (555) 101-1200',
    currentCompanyId: 'comp-1',
    currentBranchId: 'branch-2',
    primaryState: 'NC',
    avatarUrl: 'https://picsum.photos/id/1012/40/40',
    createdAt: '2021-06-10T08:30:00Z',
    updatedAt: '2024-09-25T16:20:00Z'
  },
  {
    id: 'mlo-4',
    nmlsId: '4567890',
    firstName: 'Sarah',
    lastName: 'Johnson',
    jobTitle: 'Loan Officer',
    mloStatus: 'active',
    businessEmail: 'sjohnson@firstnationalmortgage.com',
    businessPhone: '+1 (555) 101-1101',
    mobilePhone: '+1 (555) 101-1201',
    currentCompanyId: 'comp-1',
    currentBranchId: 'branch-2',
    primaryState: 'NC',
    avatarUrl: 'https://picsum.photos/id/1025/40/40',
    createdAt: '2021-08-15T11:00:00Z',
    updatedAt: '2024-09-20T13:45:00Z'
  },
  {
    id: 'mlo-5',
    nmlsId: '5678901',
    firstName: 'Christopher',
    lastName: 'Davis',
    jobTitle: 'Branch Manager',
    mloStatus: 'active',
    businessEmail: 'cdavis@firstnationalmortgage.com',
    businessPhone: '+1 (555) 102-1100',
    mobilePhone: '+1 (555) 102-1200',
    currentCompanyId: 'comp-1',
    currentBranchId: 'branch-3',
    primaryState: 'NC',
    avatarUrl: 'https://picsum.photos/id/1015/40/40',
    createdAt: '2021-10-22T09:30:00Z',
    updatedAt: '2024-09-15T15:10:00Z'
  },
  {
    id: 'mlo-6',
    nmlsId: '6789012',
    firstName: 'Jennifer',
    lastName: 'Miller',
    jobTitle: 'Mortgage Lending Officer',
    mloStatus: 'active',
    businessEmail: 'jmiller@communityfirstcu.org',
    businessPhone: '+1 (555) 200-2100',
    mobilePhone: '+1 (555) 200-2200',
    currentCompanyId: 'comp-2',
    currentBranchId: 'branch-4',
    primaryState: 'WI',
    avatarUrl: 'https://picsum.photos/id/1014/40/40',
    createdAt: '2021-04-12T10:15:00Z',
    updatedAt: '2024-09-18T12:30:00Z'
  },
  {
    id: 'mlo-7',
    nmlsId: '7890123',
    firstName: 'Daniel',
    lastName: 'Brown',
    jobTitle: 'Home Loan Specialist',
    mloStatus: 'active',
    businessEmail: 'dbrown@communityfirstcu.org',
    businessPhone: '+1 (555) 201-2100',
    currentCompanyId: 'comp-2',
    currentBranchId: 'branch-5',
    primaryState: 'WI',
    avatarUrl: 'https://picsum.photos/id/1013/40/40',
    createdAt: '2021-07-20T11:45:00Z',
    updatedAt: '2024-09-12T14:20:00Z'
  },
  {
    id: 'mlo-8',
    nmlsId: '8901234',
    firstName: 'Jessica',
    lastName: 'Anderson',
    jobTitle: 'Senior Loan Officer',
    mloStatus: 'active',
    businessEmail: 'janderson@hometownbank.com',
    businessPhone: '+1 (555) 300-3100',
    mobilePhone: '+1 (555) 300-3200',
    currentCompanyId: 'comp-3',
    currentBranchId: 'branch-6',
    primaryState: 'IA',
    avatarUrl: 'https://picsum.photos/id/1028/40/40',
    createdAt: '2021-02-15T08:00:00Z',
    updatedAt: '2024-09-28T10:15:00Z'
  },
  {
    id: 'mlo-9',
    nmlsId: '9012345',
    firstName: 'Matthew',
    lastName: 'Wilson',
    jobTitle: 'Loan Officer',
    mloStatus: 'active',
    businessEmail: 'mwilson@hometownbank.com',
    businessPhone: '+1 (555) 301-3100',
    currentCompanyId: 'comp-3',
    currentBranchId: 'branch-7',
    primaryState: 'IA',
    avatarUrl: 'https://picsum.photos/id/1016/40/40',
    createdAt: '2021-05-28T09:30:00Z',
    updatedAt: '2024-09-22T11:45:00Z'
  },
  {
    id: 'mlo-10',
    nmlsId: '1012345',
    firstName: 'Ashley',
    lastName: 'Taylor',
    jobTitle: 'Branch Manager',
    mloStatus: 'active',
    businessEmail: 'ataylor@primemortgagesolutions.com',
    businessPhone: '+1 (555) 400-4100',
    mobilePhone: '+1 (555) 400-4200',
    currentCompanyId: 'comp-4',
    currentBranchId: 'branch-8',
    primaryState: 'AZ',
    avatarUrl: 'https://picsum.photos/id/1020/40/40',
    createdAt: '2020-11-10T10:00:00Z',
    updatedAt: '2024-10-02T13:30:00Z'
  },
  {
    id: 'mlo-11',
    nmlsId: '1123456',
    firstName: 'Ryan',
    lastName: 'Martinez',
    jobTitle: 'Branch Manager',
    mloStatus: 'active',
    businessEmail: 'rmartinez@primemortgagesolutions.com',
    businessPhone: '+1 (555) 401-4100',
    mobilePhone: '+1 (555) 401-4200',
    currentCompanyId: 'comp-4',
    currentBranchId: 'branch-9',
    primaryState: 'AZ',
    avatarUrl: 'https://picsum.photos/id/1018/40/40',
    createdAt: '2021-03-15T09:15:00Z',
    updatedAt: '2024-09-25T14:50:00Z'
  },
  {
    id: 'mlo-12',
    nmlsId: '1234568',
    firstName: 'Lauren',
    lastName: 'Garcia',
    jobTitle: 'Senior Loan Officer',
    mloStatus: 'active',
    businessEmail: 'lgarcia@primemortgagesolutions.com',
    businessPhone: '+1 (555) 402-4100',
    mobilePhone: '+1 (555) 402-4200',
    currentCompanyId: 'comp-4',
    currentBranchId: 'branch-10',
    primaryState: 'AZ',
    avatarUrl: 'https://picsum.photos/id/1021/40/40',
    createdAt: '2021-06-12T10:30:00Z',
    updatedAt: '2024-09-18T16:15:00Z'
  },
  {
    id: 'mlo-13',
    nmlsId: '1345679',
    firstName: 'Brandon',
    lastName: 'Moore',
    jobTitle: 'Branch Manager',
    mloStatus: 'active',
    businessEmail: 'bmoore@capitallendinggroup.com',
    businessPhone: '+1 (555) 500-5100',
    mobilePhone: '+1 (555) 500-5200',
    currentCompanyId: 'comp-5',
    currentBranchId: 'branch-11',
    primaryState: 'CA',
    avatarUrl: 'https://picsum.photos/id/1022/40/40',
    createdAt: '2020-08-15T11:00:00Z',
    updatedAt: '2024-10-01T15:20:00Z'
  },
  {
    id: 'mlo-14',
    nmlsId: '1456790',
    firstName: 'Nicole',
    lastName: 'Thomas',
    jobTitle: 'Branch Manager',
    mloStatus: 'active',
    businessEmail: 'nthomas@capitallendinggroup.com',
    businessPhone: '+1 (555) 501-5100',
    mobilePhone: '+1 (555) 501-5200',
    currentCompanyId: 'comp-5',
    currentBranchId: 'branch-12',
    primaryState: 'CA',
    avatarUrl: 'https://picsum.photos/id/1024/40/40',
    createdAt: '2021-01-22T09:45:00Z',
    updatedAt: '2024-09-22T12:10:00Z'
  },
  {
    id: 'mlo-15',
    nmlsId: '1567901',
    firstName: 'Kevin',
    lastName: 'Jackson',
    jobTitle: 'Branch Manager',
    mloStatus: 'active',
    businessEmail: 'kjackson@capitallendinggroup.com',
    businessPhone: '+1 (555) 502-5100',
    mobilePhone: '+1 (555) 502-5200',
    currentCompanyId: 'comp-5',
    currentBranchId: 'branch-13',
    primaryState: 'CA',
    avatarUrl: 'https://picsum.photos/id/1019/40/40',
    createdAt: '2021-04-15T10:20:00Z',
    updatedAt: '2024-09-30T14:45:00Z'
  },
  {
    id: 'mlo-16',
    nmlsId: '1678012',
    firstName: 'Amanda',
    lastName: 'White',
    middleName: 'Marie',
    suffix: 'Jr.',
    preferredName: 'Mandy',
    jobTitle: 'Senior Loan Officer',
    mloStatus: 'active',
    businessEmail: 'awhite@capitallendinggroup.com',
    businessPhone: '+1 (555) 501-5101',
    mobilePhone: '+1 (555) 501-5201',
    currentCompanyId: 'comp-5',
    currentBranchId: 'branch-12',
    primaryState: 'CA',
    avatarUrl: 'https://picsum.photos/id/1029/40/40',
    createdAt: '2021-07-10T11:15:00Z',
    updatedAt: '2024-09-15T13:30:00Z'
  },
  {
    id: 'mlo-17',
    nmlsId: '1789123',
    firstName: 'David',
    lastName: 'Harris',
    jobTitle: 'Loan Officer',
    mloStatus: 'active',
    businessEmail: 'dharris@fastclosemortgage.com',
    businessPhone: '+1 (555) 800-8100',
    mobilePhone: '+1 (555) 800-8200',
    currentCompanyId: 'comp-8',
    currentBranchId: 'branch-14',
    primaryState: 'CA',
    avatarUrl: 'https://picsum.photos/id/1017/40/40',
    createdAt: '2023-08-01T10:00:00Z',
    updatedAt: '2024-10-03T11:15:00Z'
  },
  {
    id: 'mlo-18',
    nmlsId: '1890234',
    firstName: 'Michelle',
    lastName: 'Clark',
    jobTitle: 'Loan Officer',
    mloStatus: 'inactive',
    businessEmail: 'mclark.former@example.com',
    businessPhone: '+1 (555) 900-9100',
    primaryState: 'TX',
    avatarUrl: 'https://picsum.photos/id/1023/40/40',
    createdAt: '2020-05-12T09:00:00Z',
    updatedAt: '2024-03-15T10:30:00Z'
  },
  {
    id: 'mlo-19',
    nmlsId: '1901345',
    firstName: 'Robert',
    lastName: 'Lewis',
    middleName: 'James',
    suffix: 'III',
    jobTitle: 'Senior Loan Officer',
    mloStatus: 'active',
    businessEmail: 'rlewis@velocitymortgage.com',
    businessPhone: '+1 (555) 700-7100',
    mobilePhone: '+1 (555) 700-7200',
    currentCompanyId: 'comp-7',
    primaryState: 'TX',
    avatarUrl: 'https://picsum.photos/id/1030/40/40',
    createdAt: '2022-01-20T10:30:00Z',
    updatedAt: '2024-09-30T12:45:00Z'
  },
  {
    id: 'mlo-20',
    nmlsId: '2012456',
    firstName: 'Elizabeth',
    lastName: 'Robinson',
    preferredName: 'Liz',
    jobTitle: 'Loan Officer',
    mloStatus: 'active',
    businessEmail: 'erobinson@velocitymortgage.com',
    businessPhone: '+1 (555) 700-7101',
    mobilePhone: '+1 (555) 700-7201',
    currentCompanyId: 'comp-7',
    primaryState: 'TX',
    avatarUrl: 'https://picsum.photos/id/1031/40/40',
    createdAt: '2022-04-15T09:15:00Z',
    updatedAt: '2024-09-28T15:20:00Z'
  }
]

// Helper function to get full name
export function getMLOFullName(mlo: MLO): string {
  const parts = [mlo.firstName, mlo.middleName, mlo.lastName, mlo.suffix].filter(Boolean)
  return parts.join(' ')
}

// Helper function to get display name (preferred or full)
export function getMLODisplayName(mlo: MLO): string {
  return mlo.preferredName || getMLOFullName(mlo)
}

// Helper function to get MLOs with relations
export function getMLOsWithRelations(): MLOWithRelations[] {
  return mockMLOs.map(mlo => ({
    ...mlo,
    currentCompany: mlo.currentCompanyId ? {
      id: mlo.currentCompanyId,
      name: '', // Will be filled from mockCompanies
      nmlsCompanyId: ''
    } : undefined,
    currentBranch: mlo.currentBranchId ? {
      id: mlo.currentBranchId,
      name: '', // Will be filled from mockBranches
      nmlsBranchId: ''
    } : undefined,
    statesLicensed: [], // Will be calculated from mockMLOLicenses
    licenseCount: 0
  }))
}

// Export specific MLO by ID helper
export function getMLOById(id: string): MLO | undefined {
  return mockMLOs.find(m => m.id === id)
}

// Get MLOs for a specific company
export function getCompanyMLOs(companyId: string): MLO[] {
  return mockMLOs.filter(m => m.currentCompanyId === companyId)
}

// Get MLOs for a specific branch
export function getBranchMLOs(branchId: string): MLO[] {
  return mockMLOs.filter(m => m.currentBranchId === branchId)
}

// Get MLO count by company
export function getMLOCountByCompany(companyId: string): number {
  return mockMLOs.filter(m => m.currentCompanyId === companyId).length
}

// Get MLO count by branch
export function getMLOCountByBranch(branchId: string): number {
  return mockMLOs.filter(m => m.currentBranchId === branchId).length
}
