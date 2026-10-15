'use client'

import { useState } from 'react'
import { Building2, Calendar, MapPin, Plus, Edit2, Trash2, Briefcase, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { MLOEmployment, MLOEmploymentWithRelations } from '@/types'

interface EmploymentHistoryProps {
  employmentHistory: (MLOEmployment | MLOEmploymentWithRelations)[]
  currentEmployerId?: string
  onAddEmployment?: (employment: any) => void
  onEditEmployment?: (employmentId: string, updates: any) => void
  onDeleteEmployment?: (employmentId: string) => void
}

export function EmploymentHistory({
  employmentHistory,
  currentEmployerId,
  onAddEmployment,
  onEditEmployment,
  onDeleteEmployment
}: EmploymentHistoryProps) {
  const [showAddForm, setShowAddForm] = useState(false)

  // Sort by start date (most recent first)
  const sortedHistory = [...employmentHistory].sort((a, b) => {
    const dateA = new Date(a.employmentStartDate).getTime()
    const dateB = new Date(b.employmentStartDate).getTime()
    return dateB - dateA
  })

  // Separate current and previous employment
  const currentEmployment = sortedHistory.filter(e => !e.employmentEndDate)
  const previousEmployment = sortedHistory.filter(e => e.employmentEndDate)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    })
  }

  const calculateDuration = (startDate: string, endDate?: string) => {
    const start = new Date(startDate)
    const end = endDate ? new Date(endDate) : new Date()
    
    const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth())
    const years = Math.floor(months / 12)
    const remainingMonths = months % 12

    if (years === 0) {
      return `${months} month${months !== 1 ? 's' : ''}`
    } else if (remainingMonths === 0) {
      return `${years} year${years !== 1 ? 's' : ''}`
    } else {
      return `${years} year${years !== 1 ? 's' : ''}, ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`
    }
  }

  const EmploymentCard = ({ employment, isCurrent }: { employment: MLOEmployment | MLOEmploymentWithRelations; isCurrent: boolean }) => {
    // Helper functions to get related data
    const getCompanyName = () => {
      if ('company' in employment) return employment.company.name
      return 'Company' // Fallback if relations not loaded
    }

    const getBranchName = () => {
      if ('branch' in employment && employment.branch) {
        return employment.branch.name
      }
      return undefined
    }

    return (
    <div className={`relative pl-8 pb-8 ${isCurrent ? '' : 'last:pb-0'}`}>
      {/* Timeline Line */}
      {!isCurrent && (
        <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-gray-200"></div>
      )}
      
      {/* Timeline Dot */}
      <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 ${
        isCurrent 
          ? 'bg-green-500 border-green-100' 
          : 'bg-white border-gray-300'
      }`}>
        {isCurrent && <CheckCircle className="h-4 w-4 text-white absolute -top-1 -left-1" />}
      </div>

      {/* Content */}
      <div className={`p-4 rounded-lg border-2 transition-all ${
        isCurrent
          ? 'bg-green-50 border-green-200'
          : 'bg-white border-gray-200 hover:border-[#001A5B] hover:shadow-md'
      }`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-gray-900 text-lg">{employment.title}</h4>
              {isCurrent && (
                <Badge className="bg-green-500 text-white text-xs">Current</Badge>
              )}
            </div>
            <div className="flex items-center gap-2 text-[#001A5B] font-medium">
              <Building2 className="h-4 w-4" />
              <span>{getCompanyName()}</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onEditEmployment?.(employment.id, {})}
              className="p-1.5 text-gray-500 hover:text-[#001A5B] hover:bg-gray-100 rounded transition-colors"
              title="Edit employment"
            >
              <Edit2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDeleteEmployment?.(employment.id)}
              className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
              title="Delete employment"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Branch Info */}
        {getBranchName() && (
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <MapPin className="h-4 w-4" />
            <span>{getBranchName()}</span>
          </div>
        )}

        {/* Date Range */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <Calendar className="h-4 w-4" />
          <span>
            {formatDate(employment.employmentStartDate)} - {employment.employmentEndDate ? formatDate(employment.employmentEndDate) : 'Present'}
          </span>
          <span className="text-gray-400">•</span>
          <span className="text-gray-700 font-medium">
            {calculateDuration(employment.employmentStartDate, employment.employmentEndDate)}
          </span>
        </div>

        {/* Employment Type */}
        {employment.position && (
          <div className="mt-3">
            <Badge variant="outline" className="text-xs">
              {employment.position}
            </Badge>
          </div>
        )}

        {/* Notes */}
        {employment.notes && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <p className="text-sm text-gray-600 italic">{employment.notes}</p>
          </div>
        )}
      </div>
    </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
            Employment History
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            {currentEmployment.length} current, {previousEmployment.length} previous positions
          </p>
        </div>
        <Button
          onClick={() => setShowAddForm(true)}
          className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Employment
        </Button>
      </div>

      {/* Employment Timeline */}
      {employmentHistory.length === 0 ? (
        <div className="text-center py-12 px-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <h4 className="text-lg font-medium text-gray-900 mb-2">No Employment History</h4>
          <p className="text-gray-600 mb-4">
            No employment records have been added yet.
          </p>
          <Button
            onClick={() => setShowAddForm(true)}
            variant="outline"
            className="border-2 border-[#001A5B] text-[#001A5B] hover:bg-[#001A5B] hover:text-white transition-all"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add First Employment
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Current Employment Section */}
          {currentEmployment.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                Current Position{currentEmployment.length > 1 ? 's' : ''}
              </h4>
              <div>
                {currentEmployment.map(employment => (
                  <EmploymentCard 
                    key={employment.id} 
                    employment={employment} 
                    isCurrent={true}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Previous Employment Section */}
          {previousEmployment.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Previous Positions
              </h4>
              <div>
                {previousEmployment.map(employment => (
                  <EmploymentCard 
                    key={employment.id} 
                    employment={employment} 
                    isCurrent={false}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Career Stats */}
      {employmentHistory.length > 0 && (
        <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="text-center">
            <p className="text-2xl font-bold text-[#001A5B]">{employmentHistory.length}</p>
            <p className="text-xs text-gray-600 mt-1">Total Positions</p>
          </div>
          <div className="text-center border-x border-gray-300">
            <p className="text-2xl font-bold text-[#001A5B]">
              {new Set(employmentHistory.map(e => e.companyId)).size}
            </p>
            <p className="text-xs text-gray-600 mt-1">Companies</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#001A5B]">
              {(() => {
                const firstJob = sortedHistory[sortedHistory.length - 1]
                if (!firstJob) return '0'
                const years = Math.floor(
                  (new Date().getTime() - new Date(firstJob.employmentStartDate).getTime()) / (1000 * 60 * 60 * 24 * 365)
                )
                return years
              })()}
            </p>
            <p className="text-xs text-gray-600 mt-1">Years Experience</p>
          </div>
        </div>
      )}
    </div>
  )
}
