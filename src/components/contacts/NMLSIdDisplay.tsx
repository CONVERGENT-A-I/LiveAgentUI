import { Badge } from '@/components/ui/badge'

interface NMLSIdDisplayProps {
  nmlsId: string
  type?: 'mlo' | 'company' | 'branch'
  showLabel?: boolean
  className?: string
}

export function NMLSIdDisplay({ nmlsId, type = 'mlo', showLabel = true, className = '' }: NMLSIdDisplayProps) {
  const label = type === 'mlo' ? 'NMLS ID' : type === 'company' ? 'NMLS Company ID' : 'NMLS Branch ID'
  
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {showLabel && (
        <span className="text-xs font-medium text-gray-500">{label}:</span>
      )}
      <Badge variant="outline" className="font-mono text-xs bg-[#001A5B]/5 text-[#001A5B] border-[#001A5B]/20">
        {nmlsId}
      </Badge>
    </div>
  )
}
