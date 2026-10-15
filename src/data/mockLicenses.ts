import { MLOLicense, CompanyLicense, USJurisdiction } from '@/types'

// Mock MLO Licenses - Multi-state licenses for MLOs
export const mockMLOLicenses: MLOLicense[] = [
  // Adam Loos (mlo-1) - Licensed in NC, SC, VA
  {
    id: 'mlo-lic-1',
    mloId: 'mlo-1',
    state: 'NC',
    nmlsLicenseNumber: 'NC-1234567-001',
    licenseType: 'Mortgage Loan Originator',
    licenseName: 'MLO License',
    industryType: 'mortgage',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-02-01',
    licenseExpirationDate: '2025-12-31',
    renewalDate: '2025-11-01',
    sponsoringCompanyId: 'comp-1',
    sponsoringCompanyNmlsId: '123456',
    stateRegulator: 'NC Commissioner of Banks',
    lastVerifiedDate: '2024-10-01T10:00:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-02-01T09:00:00Z',
    updatedAt: '2024-10-01T10:00:00Z'
  },
  {
    id: 'mlo-lic-2',
    mloId: 'mlo-1',
    state: 'SC',
    nmlsLicenseNumber: 'SC-1234567-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-04-15',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-1',
    sponsoringCompanyNmlsId: '123456',
    stateRegulator: 'SC Department of Consumer Affairs',
    lastVerifiedDate: '2024-09-28T14:30:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-04-15T10:00:00Z',
    updatedAt: '2024-09-28T14:30:00Z'
  },
  {
    id: 'mlo-lic-3',
    mloId: 'mlo-1',
    state: 'VA',
    nmlsLicenseNumber: 'VA-1234567-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-06-01',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-1',
    sponsoringCompanyNmlsId: '123456',
    stateRegulator: 'VA Bureau of Financial Institutions',
    lastVerifiedDate: '2024-09-25T11:15:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-06-01T09:30:00Z',
    updatedAt: '2024-09-25T11:15:00Z'
  },

  // Emily Watson (mlo-2) - Licensed in NC, SC
  {
    id: 'mlo-lic-4',
    mloId: 'mlo-2',
    state: 'NC',
    nmlsLicenseNumber: 'NC-2345678-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-04-01',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-1',
    sponsoringCompanyNmlsId: '123456',
    stateRegulator: 'NC Commissioner of Banks',
    lastVerifiedDate: '2024-09-28T11:15:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-04-01T10:00:00Z',
    updatedAt: '2024-09-28T11:15:00Z'
  },
  {
    id: 'mlo-lic-5',
    mloId: 'mlo-2',
    state: 'SC',
    nmlsLicenseNumber: 'SC-2345678-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-07-20',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-1',
    sponsoringCompanyNmlsId: '123456',
    stateRegulator: 'SC Department of Consumer Affairs',
    lastVerifiedDate: '2024-09-22T15:45:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-07-20T11:30:00Z',
    updatedAt: '2024-09-22T15:45:00Z'
  },

  // Michael Rodriguez (mlo-3) - Licensed in NC only
  {
    id: 'mlo-lic-6',
    mloId: 'mlo-3',
    state: 'NC',
    nmlsLicenseNumber: 'NC-3456789-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-07-01',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-1',
    sponsoringCompanyNmlsId: '123456',
    stateRegulator: 'NC Commissioner of Banks',
    lastVerifiedDate: '2024-09-25T16:20:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-07-01T08:30:00Z',
    updatedAt: '2024-09-25T16:20:00Z'
  },

  // Jennifer Miller (mlo-6) - Licensed in WI, IL, MN
  {
    id: 'mlo-lic-7',
    mloId: 'mlo-6',
    state: 'WI',
    nmlsLicenseNumber: 'WI-6789012-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-05-01',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-2',
    sponsoringCompanyNmlsId: '234567',
    stateRegulator: 'WI Department of Financial Institutions',
    lastVerifiedDate: '2024-09-18T12:30:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-05-01T10:15:00Z',
    updatedAt: '2024-09-18T12:30:00Z'
  },
  {
    id: 'mlo-lic-8',
    mloId: 'mlo-6',
    state: 'IL',
    nmlsLicenseNumber: 'IL-6789012-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-08-15',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-2',
    sponsoringCompanyNmlsId: '234567',
    stateRegulator: 'IL Department of Financial & Professional Regulation',
    lastVerifiedDate: '2024-09-15T14:10:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-08-15T09:45:00Z',
    updatedAt: '2024-09-15T14:10:00Z'
  },
  {
    id: 'mlo-lic-9',
    mloId: 'mlo-6',
    state: 'MN',
    nmlsLicenseNumber: 'MN-6789012-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2022-01-10',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-2',
    sponsoringCompanyNmlsId: '234567',
    stateRegulator: 'MN Department of Commerce',
    lastVerifiedDate: '2024-09-10T10:20:00Z',
    verificationSource: 'nmls',
    createdAt: '2022-01-10T11:00:00Z',
    updatedAt: '2024-09-10T10:20:00Z'
  },

  // Ashley Taylor (mlo-10) - Licensed in AZ, CA, NV
  {
    id: 'mlo-lic-10',
    mloId: 'mlo-10',
    state: 'AZ',
    nmlsLicenseNumber: 'AZ-1012345-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2020-12-01',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-4',
    sponsoringCompanyNmlsId: '456789',
    stateRegulator: 'AZ Department of Financial Institutions',
    lastVerifiedDate: '2024-10-02T13:30:00Z',
    verificationSource: 'nmls',
    createdAt: '2020-12-01T10:00:00Z',
    updatedAt: '2024-10-02T13:30:00Z'
  },
  {
    id: 'mlo-lic-11',
    mloId: 'mlo-10',
    state: 'CA',
    nmlsLicenseNumber: 'CA-1012345-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-03-15',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-4',
    sponsoringCompanyNmlsId: '456789',
    stateRegulator: 'CA Department of Financial Protection & Innovation',
    lastVerifiedDate: '2024-09-30T11:45:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-03-15T09:30:00Z',
    updatedAt: '2024-09-30T11:45:00Z'
  },
  {
    id: 'mlo-lic-12',
    mloId: 'mlo-10',
    state: 'NV',
    nmlsLicenseNumber: 'NV-1012345-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-06-20',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-4',
    sponsoringCompanyNmlsId: '456789',
    stateRegulator: 'NV Division of Mortgage Lending',
    lastVerifiedDate: '2024-09-28T15:20:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-06-20T10:15:00Z',
    updatedAt: '2024-09-28T15:20:00Z'
  },

  // Brandon Moore (mlo-13) - Licensed in CA, OR, WA (West Coast coverage)
  {
    id: 'mlo-lic-13',
    mloId: 'mlo-13',
    state: 'CA',
    nmlsLicenseNumber: 'CA-1345679-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2020-09-01',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-5',
    sponsoringCompanyNmlsId: '567890',
    stateRegulator: 'CA Department of Financial Protection & Innovation',
    lastVerifiedDate: '2024-10-01T15:20:00Z',
    verificationSource: 'nmls',
    createdAt: '2020-09-01T11:00:00Z',
    updatedAt: '2024-10-01T15:20:00Z'
  },
  {
    id: 'mlo-lic-14',
    mloId: 'mlo-13',
    state: 'OR',
    nmlsLicenseNumber: 'OR-1345679-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-01-15',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-5',
    sponsoringCompanyNmlsId: '567890',
    stateRegulator: 'OR Division of Financial Regulation',
    lastVerifiedDate: '2024-09-28T12:40:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-01-15T10:30:00Z',
    updatedAt: '2024-09-28T12:40:00Z'
  },
  {
    id: 'mlo-lic-15',
    mloId: 'mlo-13',
    state: 'WA',
    nmlsLicenseNumber: 'WA-1345679-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2021-05-20',
    licenseExpirationDate: '2025-12-31',
    sponsoringCompanyId: 'comp-5',
    sponsoringCompanyNmlsId: '567890',
    stateRegulator: 'WA Department of Financial Institutions',
    lastVerifiedDate: '2024-09-25T14:15:00Z',
    verificationSource: 'nmls',
    createdAt: '2021-05-20T09:45:00Z',
    updatedAt: '2024-09-25T14:15:00Z'
  },

  // Michelle Clark (mlo-18) - Inactive MLO with expired license
  {
    id: 'mlo-lic-16',
    mloId: 'mlo-18',
    state: 'TX',
    nmlsLicenseNumber: 'TX-1890234-001',
    licenseType: 'Mortgage Loan Originator',
    licenseStatus: 'expired',
    statusEffectiveDate: '2024-01-01',
    licenseEffectiveDate: '2020-06-01',
    licenseExpirationDate: '2023-12-31',
    stateRegulator: 'TX Department of Savings & Mortgage Lending',
    licenseNotes: 'License expired, MLO no longer active in industry',
    lastVerifiedDate: '2024-03-15T10:30:00Z',
    verificationSource: 'state_regulator',
    createdAt: '2020-06-01T09:00:00Z',
    updatedAt: '2024-03-15T10:30:00Z'
  }
]

// Mock Company Licenses - Multi-state licenses for companies
export const mockCompanyLicenses: CompanyLicense[] = [
  // First National Mortgage Corporation - NC, SC, VA, GA
  {
    id: 'comp-lic-1',
    companyId: 'comp-1',
    state: 'NC',
    nmlsCompanyId: '123456',
    licenseNumber: 'NC-L-123456',
    licenseType: 'Mortgage Lender',
    licenseName: 'Mortgage Lender License',
    industryType: 'mortgage',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2023-01-15',
    expirationDate: '2025-12-31',
    renewalDate: '2025-11-01',
    stateRegulator: 'NC Commissioner of Banks',
    lastVerifiedDate: '2024-10-01T14:30:00Z',
    verificationSource: 'nmls',
    createdAt: '2023-01-15T10:00:00Z',
    updatedAt: '2024-10-01T14:30:00Z'
  },
  {
    id: 'comp-lic-2',
    companyId: 'comp-1',
    state: 'SC',
    nmlsCompanyId: '123456',
    licenseNumber: 'SC-MBL-123456',
    licenseType: 'Mortgage Lender/Servicer',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2023-02-20',
    expirationDate: '2025-12-31',
    stateRegulator: 'SC Department of Consumer Affairs',
    lastVerifiedDate: '2024-09-28T16:45:00Z',
    verificationSource: 'nmls',
    createdAt: '2023-02-20T11:00:00Z',
    updatedAt: '2024-09-28T16:45:00Z'
  },
  {
    id: 'comp-lic-3',
    companyId: 'comp-1',
    state: 'VA',
    nmlsCompanyId: '123456',
    licenseNumber: 'VA-MC-123456',
    licenseType: 'Mortgage Lender',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2023-03-10',
    expirationDate: '2025-12-31',
    stateRegulator: 'VA Bureau of Financial Institutions',
    lastVerifiedDate: '2024-09-25T11:15:00Z',
    verificationSource: 'nmls',
    createdAt: '2023-03-10T09:30:00Z',
    updatedAt: '2024-09-25T11:15:00Z'
  },
  {
    id: 'comp-lic-4',
    companyId: 'comp-1',
    state: 'GA',
    nmlsCompanyId: '123456',
    licenseNumber: 'GA-ML-123456',
    licenseType: 'Mortgage Lender',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2023-05-01',
    expirationDate: '2025-12-31',
    stateRegulator: 'GA Department of Banking and Finance',
    lastVerifiedDate: '2024-09-20T13:20:00Z',
    verificationSource: 'nmls',
    createdAt: '2023-05-01T10:15:00Z',
    updatedAt: '2024-09-20T13:20:00Z'
  },

  // Community First Credit Union - WI, IL, MN
  {
    id: 'comp-lic-5',
    companyId: 'comp-2',
    state: 'WI',
    nmlsCompanyId: '234567',
    licenseNumber: 'WI-CU-234567',
    licenseType: 'Credit Union',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2023-03-20',
    expirationDate: '2025-12-31',
    stateRegulator: 'WI Department of Financial Institutions',
    lastVerifiedDate: '2024-09-15T11:20:00Z',
    verificationSource: 'nmls',
    createdAt: '2023-03-20T09:00:00Z',
    updatedAt: '2024-09-15T11:20:00Z'
  },
  {
    id: 'comp-lic-6',
    companyId: 'comp-2',
    state: 'IL',
    nmlsCompanyId: '234567',
    licenseNumber: 'IL-CU-234567',
    licenseType: 'Credit Union - Residential Mortgage',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2023-06-15',
    expirationDate: '2025-12-31',
    stateRegulator: 'IL Department of Financial & Professional Regulation',
    lastVerifiedDate: '2024-09-12T14:50:00Z',
    verificationSource: 'nmls',
    createdAt: '2023-06-15T10:30:00Z',
    updatedAt: '2024-09-12T14:50:00Z'
  },

  // Capital Lending Group - CA, OR, WA, NV, AZ (Multi-state presence)
  {
    id: 'comp-lic-7',
    companyId: 'comp-5',
    state: 'CA',
    nmlsCompanyId: '567890',
    licenseNumber: 'CA-DBO-567890',
    licenseType: 'California Financing Law License',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2022-08-12',
    expirationDate: '2025-12-31',
    stateRegulator: 'CA Department of Financial Protection & Innovation',
    lastVerifiedDate: '2024-10-01T15:00:00Z',
    verificationSource: 'nmls',
    createdAt: '2022-08-12T11:00:00Z',
    updatedAt: '2024-10-01T15:00:00Z'
  },
  {
    id: 'comp-lic-8',
    companyId: 'comp-5',
    state: 'OR',
    nmlsCompanyId: '567890',
    licenseNumber: 'OR-ML-567890',
    licenseType: 'Mortgage Lender',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2022-10-01',
    expirationDate: '2025-12-31',
    stateRegulator: 'OR Division of Financial Regulation',
    lastVerifiedDate: '2024-09-28T12:45:00Z',
    verificationSource: 'nmls',
    createdAt: '2022-10-01T10:00:00Z',
    updatedAt: '2024-09-28T12:45:00Z'
  },
  {
    id: 'comp-lic-9',
    companyId: 'comp-5',
    state: 'WA',
    nmlsCompanyId: '567890',
    licenseNumber: 'WA-CL-567890',
    licenseType: 'Consumer Loan Company',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2022-11-15',
    expirationDate: '2025-12-31',
    stateRegulator: 'WA Department of Financial Institutions',
    lastVerifiedDate: '2024-09-25T14:15:00Z',
    verificationSource: 'nmls',
    createdAt: '2022-11-15T09:30:00Z',
    updatedAt: '2024-09-25T14:15:00Z'
  },
  {
    id: 'comp-lic-10',
    companyId: 'comp-5',
    state: 'NV',
    nmlsCompanyId: '567890',
    licenseNumber: 'NV-ML-567890',
    licenseType: 'Mortgage Lender',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2023-01-20',
    expirationDate: '2025-12-31',
    stateRegulator: 'NV Division of Mortgage Lending',
    lastVerifiedDate: '2024-09-30T16:10:00Z',
    verificationSource: 'nmls',
    createdAt: '2023-01-20T10:15:00Z',
    updatedAt: '2024-09-30T16:10:00Z'
  },
  {
    id: 'comp-lic-11',
    companyId: 'comp-5',
    state: 'AZ',
    nmlsCompanyId: '567890',
    licenseNumber: 'AZ-MB-567890',
    licenseType: 'Mortgage Banker',
    licenseStatus: 'approved',
    statusEffectiveDate: '2024-01-01',
    effectiveDate: '2023-03-05',
    expirationDate: '2025-12-31',
    stateRegulator: 'AZ Department of Financial Institutions',
    lastVerifiedDate: '2024-09-22T11:30:00Z',
    verificationSource: 'nmls',
    createdAt: '2023-03-05T09:45:00Z',
    updatedAt: '2024-09-22T11:30:00Z'
  }
]

// Helper functions
export function getMLOLicenses(mloId: string): MLOLicense[] {
  return mockMLOLicenses.filter(l => l.mloId === mloId)
}

export function getCompanyLicenses(companyId: string): CompanyLicense[] {
  return mockCompanyLicenses.filter(l => l.companyId === companyId)
}

export function getMLOStatesLicensed(mloId: string): USJurisdiction[] {
  return mockMLOLicenses
    .filter(l => l.mloId === mloId && (l.licenseStatus === 'approved' || l.licenseStatus === 'approved_inactive'))
    .map(l => l.state)
}

export function getCompanyStatesLicensed(companyId: string): USJurisdiction[] {
  return mockCompanyLicenses
    .filter(l => l.companyId === companyId && (l.licenseStatus === 'approved' || l.licenseStatus === 'approved_inactive'))
    .map(l => l.state)
}

export function hasActiveLicense(mloId: string): boolean {
  return mockMLOLicenses.some(l => l.mloId === mloId && l.licenseStatus === 'approved')
}
