import type { MLO, Company, Branch } from '@/types'
import { getCompanyById, getBranchById } from '@/data'

/**
 * Export MLOs to CSV format
 */
export function exportMLOsToCSV(mlos: MLO[]): void {
  const headers = [
    'NMLS ID',
    'First Name',
    'Middle Name',
    'Last Name',
    'Suffix',
    'Preferred Name',
    'Job Title',
    'Status',
    'Business Email',
    'Business Phone',
    'Mobile Phone',
    'Current Company',
    'Current Branch'
  ]

  const rows = mlos.map(mlo => {
    const currentCompany = mlo.currentCompanyId ? getCompanyById(mlo.currentCompanyId) : undefined
    const currentBranch = mlo.currentBranchId ? getBranchById(mlo.currentBranchId) : undefined
    
    return [
      mlo.nmlsId,
      mlo.firstName,
      mlo.middleName || '',
      mlo.lastName,
      mlo.suffix || '',
      mlo.preferredName || '',
      mlo.jobTitle,
      mlo.mloStatus,
      mlo.businessEmail,
      mlo.businessPhone,
      mlo.mobilePhone || '',
      currentCompany?.legalName || '',
      currentBranch?.branchName || ''
    ]
  })

  downloadCSV([headers, ...rows], 'mlos-export.csv')
}

/**
 * Export Companies to CSV format
 */
export function exportCompaniesToCSV(companies: Company[]): void {
  const headers = [
    'NMLS Company ID',
    'Legal Name',
    'DBA Name',
    'Company Type',
    'Main Phone',
    'Main Email',
    'Website',
    'Street Address',
    'City',
    'State',
    'ZIP Code',
    'Partnership Status',
    'Business Channels',
    'LOS System',
    'CRM System'
  ]

  const rows = companies.map(company => [
    company.nmlsCompanyId,
    company.legalName,
    company.dbaName || '',
    company.companyType,
    company.mainPhone,
    company.mainEmail || '',
    company.website || '',
    company.headquartersAddress.street,
    company.headquartersAddress.city,
    company.headquartersAddress.state,
    company.headquartersAddress.zipCode,
    company.partnershipStatus,
    company.businessChannels.join('; '),
    company.losSystem || '',
    company.crmSystem || ''
  ])

  downloadCSV([headers, ...rows], 'companies-export.csv')
}

/**
 * Export Branches to CSV format
 */
export function exportBranchesToCSV(branches: Branch[]): void {
  const headers = [
    'NMLS Branch ID',
    'Branch Name',
    'Company Name',
    'Is Headquarters',
    'Phone',
    'Email',
    'Street Address',
    'City',
    'State',
    'ZIP Code'
  ]

  const rows = branches.map(branch => [
    branch.nmlsBranchId || '',
    branch.branchName,
    '', // Will need to be populated with company name
    'No', // isHeadquarters removed from Branch type
    branch.phone || '',
    '', // email removed from Branch type
    branch.address.street,
    branch.address.city,
    branch.address.state,
    branch.address.zipCode
  ])

  downloadCSV([headers, ...rows], 'branches-export.csv')
}

/**
 * Download CSV file
 */
function downloadCSV(data: string[][], filename: string): void {
  // Escape and quote CSV values
  const csvContent = data.map(row => 
    row.map(cell => {
      const value = String(cell || '')
      // Escape quotes and wrap in quotes if contains comma, quote, or newline
      if (value.includes(',') || value.includes('"') || value.includes('\n')) {
        return `"${value.replace(/"/g, '""')}"`
      }
      return value
    }).join(',')
  ).join('\n')

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Export to Excel format (XLSX)
 * Note: This is a simplified version. For production, consider using a library like xlsx or exceljs
 */
export function exportMLOsToExcel(mlos: MLO[]): void {
  // For now, export as CSV with .xlsx extension
  // In production, implement proper Excel export with formatting
  exportMLOsToCSV(mlos)
  console.log('Excel export - using CSV format. Consider implementing xlsx library for full Excel support.')
}

export function exportCompaniesToExcel(companies: Company[]): void {
  exportCompaniesToCSV(companies)
  console.log('Excel export - using CSV format. Consider implementing xlsx library for full Excel support.')
}

export function exportBranchesToExcel(branches: Branch[]): void {
  exportBranchesToCSV(branches)
  console.log('Excel export - using CSV format. Consider implementing xlsx library for full Excel support.')
}

/**
 * Export to PDF format
 * Note: This requires a PDF generation library like jsPDF or pdfmake
 */
export function exportMLOsToPDF(mlos: MLO[]): void {
  console.log('PDF export not yet implemented. Consider using jsPDF or pdfmake library.')
  // Fallback to CSV for now
  exportMLOsToCSV(mlos)
}

export function exportCompaniesToPDF(companies: Company[]): void {
  console.log('PDF export not yet implemented. Consider using jsPDF or pdfmake library.')
  exportCompaniesToCSV(companies)
}

export function exportBranchesToPDF(branches: Branch[]): void {
  console.log('PDF export not yet implemented. Consider using jsPDF or pdfmake library.')
  exportBranchesToCSV(branches)
}

/**
 * Print contact information
 */
export function printMLOList(mlos: MLO[]): void {
  const printWindow = window.open('', '_blank')
  if (!printWindow) return

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>MLO List</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h1 { color: #001A5B; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #001A5B; color: white; }
        tr:nth-child(even) { background-color: #f2f2f2; }
        @media print {
          button { display: none; }
        }
      </style>
    </head>
    <body>
      <h1>MLO List (${mlos.length} records)</h1>
      <button onclick="window.print()">Print</button>
      <table>
        <thead>
          <tr>
            <th>NMLS ID</th>
            <th>Name</th>
            <th>Job Title</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${mlos.map(mlo => `
            <tr>
              <td>${mlo.nmlsId}</td>
              <td>${mlo.firstName} ${mlo.lastName}</td>
              <td>${mlo.jobTitle}</td>
              <td>${mlo.businessEmail}</td>
              <td>${mlo.businessPhone}</td>
              <td>${mlo.mloStatus}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </body>
    </html>
  `

  printWindow.document.write(html)
  printWindow.document.close()
}
