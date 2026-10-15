// Central export file for all mock data

// Companies
export {
  mockCompanies,
  mockCompanyContacts,
  getCompaniesWithRelations,
  getCompanyById,
  getCompanyContacts
} from './mockCompanies'

// Branches
export {
  mockBranches,
  getBranchesWithRelations,
  getBranchById,
  getCompanyBranches,
  getBranchCountByCompany
} from './mockBranches'

// MLOs
export {
  mockMLOs,
  getMLOFullName,
  getMLODisplayName,
  getMLOsWithRelations,
  getMLOById,
  getCompanyMLOs,
  getBranchMLOs,
  getMLOCountByCompany,
  getMLOCountByBranch
} from './mockMLOs'

// Licenses
export {
  mockMLOLicenses,
  mockCompanyLicenses,
  getMLOLicenses,
  getCompanyLicenses,
  getMLOStatesLicensed,
  getCompanyStatesLicensed,
  hasActiveLicense
} from './mockLicenses'

// Employment
export {
  mockEmploymentHistory,
  getMLOEmploymentHistory,
  getCurrentEmployment,
  getCompanyEmployees,
  getBranchEmployees,
  calculateYearsOfService,
  calculateTotalExperience
} from './mockEmployment'

// Re-export all types for convenience
export * from '@/types'
