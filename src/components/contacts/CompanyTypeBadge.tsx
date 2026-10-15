import { Badge } from '@/components/ui/badge'
import { CompanyType } from '@/types'

interface CompanyTypeBadgeProps {
  type: CompanyType
  className?: string
}

const companyTypeLabels: Record<CompanyType, string> = {
  imb: 'IMB',
  community_bank: 'Community Bank',
  credit_union: 'Credit Union',
  mortgage_broker: 'Mortgage Broker',
  national_bank: 'National Bank',
  savings_loan: 'Savings & Loan',
  cuso: 'CUSO',
  fintech: 'FinTech',
  correspondent: 'Correspondent',
  wholesale: 'Wholesale',
  retail: 'Retail',
  tpo: 'TPO'
}

const companyTypeColors: Record<CompanyType, string> = {
  imb: 'bg-blue-100 text-blue-700 border-blue-200',
  community_bank: 'bg-green-100 text-green-700 border-green-200',
  credit_union: 'bg-purple-100 text-purple-700 border-purple-200',
  mortgage_broker: 'bg-orange-100 text-orange-700 border-orange-200',
  national_bank: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  savings_loan: 'bg-teal-100 text-teal-700 border-teal-200',
  cuso: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  fintech: 'bg-pink-100 text-pink-700 border-pink-200',
  correspondent: 'bg-amber-100 text-amber-700 border-amber-200',
  wholesale: 'bg-lime-100 text-lime-700 border-lime-200',
  retail: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  tpo: 'bg-violet-100 text-violet-700 border-violet-200'
}

export function CompanyTypeBadge({ type, className = '' }: CompanyTypeBadgeProps) {
  return (
    <Badge 
      variant="outline" 
      className={`text-xs font-semibold ${companyTypeColors[type]} ${className}`}
    >
      {companyTypeLabels[type]}
    </Badge>
  )
}
