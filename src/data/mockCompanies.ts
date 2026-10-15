import { Company, CompanyContact, CompanyWithRelations } from '@/types'

// Mock Companies - Various lender types
export const mockCompanies: Company[] = [
  {
    id: 'comp-1',
    legalName: 'First National Mortgage Corporation',
    dbaName: 'First National Lending',
    nmlsCompanyId: '123456',
    companyType: 'imb',
    website: 'https://firstnationalmortgage.com',
    mainPhone: '+1 (555) 100-1000',
    mainEmail: 'info@firstnationalmortgage.com',
    headquartersAddress: {
      street: '1500 Financial Plaza',
      city: 'Charlotte',
      state: 'NC',
      zipCode: '28202',
      country: 'USA'
    },
    businessChannels: ['retail', 'wholesale'],
    mortgageProducts: ['Conventional', 'FHA', 'VA', 'USDA', 'Jumbo'],
    losSystem: 'Encompass',
    crmSystem: 'Salesforce',
    partnershipStatus: 'customer',
    logoUrl: '/logos/first-national.png',
    createdAt: '2023-01-15T10:00:00Z',
    updatedAt: '2024-10-01T14:30:00Z'
  },
  {
    id: 'comp-2',
    legalName: 'Community First Credit Union',
    nmlsCompanyId: '234567',
    companyType: 'credit_union',
    website: 'https://communityfirstcu.org',
    mainPhone: '+1 (555) 200-2000',
    mainEmail: 'mortgages@communityfirstcu.org',
    headquartersAddress: {
      street: '800 Main Street',
      city: 'Madison',
      state: 'WI',
      zipCode: '53703',
      country: 'USA'
    },
    businessChannels: ['retail'],
    mortgageProducts: ['Conventional', 'FHA', 'VA'],
    losSystem: 'Black Knight',
    partnershipStatus: 'pilot',
    createdAt: '2023-03-20T09:00:00Z',
    updatedAt: '2024-09-15T11:20:00Z'
  },
  {
    id: 'comp-3',
    legalName: 'Hometown Community Bank',
    nmlsCompanyId: '345678',
    companyType: 'community_bank',
    website: 'https://hometownbank.com',
    mainPhone: '+1 (555) 300-3000',
    mainEmail: 'lending@hometownbank.com',
    headquartersAddress: {
      street: '250 Commerce Drive',
      city: 'Des Moines',
      state: 'IA',
      zipCode: '50309',
      country: 'USA'
    },
    businessChannels: ['retail'],
    mortgageProducts: ['Conventional', 'FHA', 'VA', 'Construction'],
    losSystem: 'Calyx Point',
    crmSystem: 'HubSpot',
    partnershipStatus: 'qualified',
    createdAt: '2023-02-10T08:30:00Z',
    updatedAt: '2024-09-28T16:45:00Z'
  },
  {
    id: 'comp-4',
    legalName: 'Prime Mortgage Solutions LLC',
    dbaName: 'Prime Lending',
    nmlsCompanyId: '456789',
    companyType: 'mortgage_broker',
    website: 'https://primemortgagesolutions.com',
    mainPhone: '+1 (555) 400-4000',
    mainEmail: 'info@primemortgagesolutions.com',
    headquartersAddress: {
      street: '3400 Business Park Lane',
      street2: 'Suite 200',
      city: 'Phoenix',
      state: 'AZ',
      zipCode: '85012',
      country: 'USA'
    },
    businessChannels: ['retail', 'correspondent'],
    mortgageProducts: ['Conventional', 'FHA', 'VA', 'USDA', 'Reverse'],
    losSystem: 'Encompass',
    partnershipStatus: 'customer',
    logoUrl: '/logos/prime-lending.png',
    createdAt: '2022-11-05T10:15:00Z',
    updatedAt: '2024-10-02T09:30:00Z'
  },
  {
    id: 'comp-5',
    legalName: 'Capital Lending Group Inc',
    nmlsCompanyId: '567890',
    companyType: 'imb',
    website: 'https://capitallendinggroup.com',
    mainPhone: '+1 (555) 500-5000',
    mainEmail: 'info@capitallendinggroup.com',
    headquartersAddress: {
      street: '1200 Capitol Avenue',
      city: 'Sacramento',
      state: 'CA',
      zipCode: '95814',
      country: 'USA'
    },
    businessChannels: ['retail', 'wholesale', 'correspondent'],
    mortgageProducts: ['Conventional', 'FHA', 'VA', 'Jumbo', 'Non-QM'],
    losSystem: 'Encompass',
    crmSystem: 'Salesforce',
    partnershipStatus: 'customer',
    createdAt: '2022-08-12T11:00:00Z',
    updatedAt: '2024-10-01T15:00:00Z'
  },
  {
    id: 'comp-6',
    legalName: 'Nationwide Bank NA',
    nmlsCompanyId: '678901',
    companyType: 'national_bank',
    website: 'https://nationwidebank.com',
    mainPhone: '+1 (555) 600-6000',
    mainEmail: 'mortgages@nationwidebank.com',
    headquartersAddress: {
      street: '500 Park Avenue',
      city: 'New York',
      state: 'NY',
      zipCode: '10022',
      country: 'USA'
    },
    businessChannels: ['retail'],
    mortgageProducts: ['Conventional', 'FHA', 'VA', 'Jumbo', 'HELOC'],
    losSystem: 'LoanSphere',
    crmSystem: 'Microsoft Dynamics',
    partnershipStatus: 'prospect',
    logoUrl: '/logos/nationwide-bank.png',
    createdAt: '2023-06-01T09:00:00Z',
    updatedAt: '2024-09-20T14:15:00Z'
  },
  {
    id: 'comp-7',
    legalName: 'Velocity Mortgage Partners',
    nmlsCompanyId: '789012',
    companyType: 'wholesale',
    website: 'https://velocitymortgagepartners.com',
    mainPhone: '+1 (555) 700-7000',
    mainEmail: 'partners@velocitymortgage.com',
    headquartersAddress: {
      street: '8900 Technology Way',
      city: 'Austin',
      state: 'TX',
      zipCode: '78759',
      country: 'USA'
    },
    businessChannels: ['wholesale', 'tpo'],
    mortgageProducts: ['Conventional', 'FHA', 'VA', 'USDA', 'Non-QM'],
    losSystem: 'Encompass',
    partnershipStatus: 'customer',
    createdAt: '2023-04-18T10:30:00Z',
    updatedAt: '2024-09-30T12:00:00Z'
  },
  {
    id: 'comp-8',
    legalName: 'FinTech Home Loans Inc',
    dbaName: 'FastClose Mortgage',
    nmlsCompanyId: '890123',
    companyType: 'fintech',
    website: 'https://fastclosemortgage.com',
    mainPhone: '+1 (555) 800-8000',
    mainEmail: 'support@fastclosemortgage.com',
    headquartersAddress: {
      street: '100 Innovation Drive',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105',
      country: 'USA'
    },
    businessChannels: ['retail'],
    mortgageProducts: ['Conventional', 'FHA', 'VA', 'Jumbo'],
    losSystem: 'Proprietary Platform',
    crmSystem: 'Proprietary CRM',
    partnershipStatus: 'qualified',
    logoUrl: '/logos/fastclose.png',
    createdAt: '2023-07-22T13:00:00Z',
    updatedAt: '2024-10-03T10:45:00Z'
  }
]

// Mock Company Contacts
export const mockCompanyContacts: CompanyContact[] = [
  // First National Mortgage Corporation Contacts
  {
    id: 'contact-1',
    companyId: 'comp-1',
    role: 'ceo',
    firstName: 'Robert',
    lastName: 'Thompson',
    title: 'Chief Executive Officer',
    email: 'rthompson@firstnationalmortgage.com',
    phone: '+1 (555) 100-1001',
    mobilePhone: '+1 (555) 100-1101',
    isPrimary: true,
    isActive: true,
    preferredContactMethod: 'email',
    startDate: '2020-01-15',
    notes: 'Founder and CEO, decision maker for technology partnerships'
  },
  {
    id: 'contact-2',
    companyId: 'comp-1',
    role: 'head_of_mortgage',
    firstName: 'Sarah',
    lastName: 'Martinez',
    title: 'EVP, Head of Mortgage Production',
    email: 'smartinez@firstnationalmortgage.com',
    phone: '+1 (555) 100-1002',
    mobilePhone: '+1 (555) 100-1102',
    isPrimary: false,
    isActive: true,
    preferredContactMethod: 'phone',
    startDate: '2020-03-01'
  },
  {
    id: 'contact-3',
    companyId: 'comp-1',
    role: 'compliance',
    firstName: 'Michael',
    lastName: 'Chen',
    title: 'Chief Compliance Officer',
    email: 'mchen@firstnationalmortgage.com',
    phone: '+1 (555) 100-1003',
    isPrimary: false,
    isActive: true,
    preferredContactMethod: 'email',
    startDate: '2021-06-15'
  },
  {
    id: 'contact-4',
    companyId: 'comp-1',
    role: 'it_cto',
    firstName: 'Jennifer',
    lastName: 'Park',
    title: 'Chief Technology Officer',
    email: 'jpark@firstnationalmortgage.com',
    phone: '+1 (555) 100-1004',
    mobilePhone: '+1 (555) 100-1104',
    isPrimary: false,
    isActive: true,
    preferredContactMethod: 'email',
    startDate: '2021-09-01',
    notes: 'Primary contact for ConvergentAI integration'
  },
  
  // Community First Credit Union Contacts
  {
    id: 'contact-5',
    companyId: 'comp-2',
    role: 'ceo',
    firstName: 'David',
    lastName: 'Wilson',
    title: 'President & CEO',
    email: 'dwilson@communityfirstcu.org',
    phone: '+1 (555) 200-2001',
    isPrimary: true,
    isActive: true,
    preferredContactMethod: 'phone',
    startDate: '2019-05-01'
  },
  {
    id: 'contact-6',
    companyId: 'comp-2',
    role: 'chief_lending_officer',
    firstName: 'Amanda',
    lastName: 'Rodriguez',
    title: 'VP of Lending',
    email: 'arodriguez@communityfirstcu.org',
    phone: '+1 (555) 200-2002',
    mobilePhone: '+1 (555) 200-2102',
    isPrimary: false,
    isActive: true,
    preferredContactMethod: 'email',
    startDate: '2020-08-15'
  },
  
  // Prime Mortgage Solutions Contacts
  {
    id: 'contact-7',
    companyId: 'comp-4',
    role: 'ceo',
    firstName: 'James',
    lastName: 'Peterson',
    title: 'Owner & CEO',
    email: 'jpeterson@primemortgagesolutions.com',
    phone: '+1 (555) 400-4001',
    mobilePhone: '+1 (555) 400-4101',
    isPrimary: true,
    isActive: true,
    preferredContactMethod: 'mobile',
    startDate: '2018-01-01',
    notes: 'Founder, very responsive to technology solutions'
  },
  {
    id: 'contact-8',
    companyId: 'comp-4',
    role: 'operations',
    firstName: 'Lisa',
    lastName: 'Anderson',
    title: 'Director of Operations',
    email: 'landerson@primemortgagesolutions.com',
    phone: '+1 (555) 400-4002',
    isPrimary: false,
    isActive: true,
    preferredContactMethod: 'email',
    startDate: '2019-04-01'
  },
  
  // Capital Lending Group Contacts
  {
    id: 'contact-9',
    companyId: 'comp-5',
    role: 'ceo',
    firstName: 'Richard',
    lastName: 'Foster',
    title: 'President',
    email: 'rfoster@capitallendinggroup.com',
    phone: '+1 (555) 500-5001',
    isPrimary: true,
    isActive: true,
    preferredContactMethod: 'phone',
    startDate: '2017-03-01'
  },
  {
    id: 'contact-10',
    companyId: 'comp-5',
    role: 'national_sales_manager',
    firstName: 'Karen',
    lastName: 'White',
    title: 'National Sales Manager',
    email: 'kwhite@capitallendinggroup.com',
    phone: '+1 (555) 500-5002',
    mobilePhone: '+1 (555) 500-5102',
    isPrimary: false,
    isActive: true,
    preferredContactMethod: 'mobile',
    startDate: '2018-07-15'
  }
]

// Helper function to get companies with relations
export function getCompaniesWithRelations(): CompanyWithRelations[] {
  // This will be enhanced with actual branch/MLO data
  return mockCompanies.map(company => ({
    ...company,
    branchCount: 0, // Will be calculated from mockBranches
    mloCount: 0, // Will be calculated from mockMLOs
    statesLicensed: [], // Will be calculated from mockCompanyLicenses
    licenseCount: 0,
    primaryContact: mockCompanyContacts.find(c => c.companyId === company.id && c.isPrimary),
    contacts: mockCompanyContacts.filter(c => c.companyId === company.id)
  }))
}

// Export specific company by ID helper
export function getCompanyById(id: string): Company | undefined {
  return mockCompanies.find(c => c.id === id)
}

// Get contacts for a specific company
export function getCompanyContacts(companyId: string): CompanyContact[] {
  return mockCompanyContacts.filter(c => c.companyId === companyId)
}
