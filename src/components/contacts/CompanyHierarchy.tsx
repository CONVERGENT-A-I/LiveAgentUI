'use client'

import { useMemo } from 'react'
import { Building2, MapPin, Users, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import type { Company, Branch } from '@/types'

interface CompanyHierarchyProps {
  company: Company
  branches: Branch[]
  mloCountByBranch: Record<string, number>
  onBranchClick?: (branchId: string) => void
}

export function CompanyHierarchy({
  company,
  branches,
  mloCountByBranch,
  onBranchClick
}: CompanyHierarchyProps) {
  const router = useRouter()

  // Group branches by state
  const branchesByState = useMemo(() => {
    const grouped: Record<string, Branch[]> = {}
    
    branches.forEach(branch => {
      const state = branch.address.state
      if (!grouped[state]) {
        grouped[state] = []
      }
      grouped[state].push(branch)
    })

    // Sort branches within each state
    Object.keys(grouped).forEach(state => {
      grouped[state].sort((a, b) => {
        // Sort by city
        return a.address.city.localeCompare(b.address.city)
      })
    })

    return grouped
  }, [branches])

  const totalMLOs = useMemo(() => {
    return Object.values(mloCountByBranch).reduce((sum, count) => sum + count, 0)
  }, [mloCountByBranch])

  const handleBranchClick = (branchId: string) => {
    if (onBranchClick) {
      onBranchClick(branchId)
    } else {
      router.push(`/contacts/branch/${branchId}`)
    }
  }

  return (
    <div className="space-y-6">
      {/* Company Root */}
      <div className="bg-white rounded-lg shadow-md border-2 border-[#001A5B] p-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-[#001A5B] to-[#000d2e] rounded-lg flex items-center justify-center">
            <Building2 className="h-8 w-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-[#001A5B] mb-1">
              {company.legalName}
            </h2>
            {company.dbaName && (
              <p className="text-gray-600 mb-2">DBA: {company.dbaName}</p>
            )}
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{company.headquartersAddress.city}, {company.headquartersAddress.state}</span>
              </div>
              <div className="flex items-center gap-1">
                <Building2 className="h-4 w-4" />
                <span>{branches.length} branch{branches.length !== 1 ? 'es' : ''}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{totalMLOs} MLOs</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Branch Tree */}
      {branches.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No branches have been added yet</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(branchesByState)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([state, stateBranches]) => (
              <div key={state}>
                {/* State Header */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-px bg-gray-300 flex-1"></div>
                  <h3 className="font-semibold text-gray-700 px-3">
                    {state} ({stateBranches.length})
                  </h3>
                  <div className="h-px bg-gray-300 flex-1"></div>
                </div>

                {/* Branches in State */}
                <div className="space-y-3 ml-8">
                  {stateBranches.map((branch, index) => {
                    const mloCount = mloCountByBranch[branch.id] || 0
                    const isLast = index === stateBranches.length - 1

                    return (
                      <div key={branch.id} className="relative">
                        {/* Connection Line */}
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-300" style={{
                          height: isLast ? '50%' : '100%'
                        }}></div>
                        <div className="absolute left-0 top-1/2 w-8 h-px bg-gray-300"></div>

                        {/* Branch Card */}
                        <button
                          onClick={() => handleBranchClick(branch.id)}
                          className="ml-8 w-full bg-white rounded-lg shadow-sm border-2 border-gray-200 p-4 hover:border-[#001A5B] hover:shadow-md transition-all text-left group"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3 flex-1">
                              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                                <MapPin className="h-5 w-5 text-[#001A5B]" />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 group-hover:text-[#001A5B] transition-colors flex items-center gap-2">
                                  {branch.branchName}
                                </h4>
                                <p className="text-sm text-gray-600 mt-1">
                                  {branch.address.street}
                                  {branch.address.street2 && `, ${branch.address.street2}`}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {branch.address.city}, {branch.address.state} {branch.address.zipCode}
                                </p>
                                <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                                  <div className="flex items-center gap-1">
                                    <Users className="h-4 w-4" />
                                    <span>{mloCount} MLO{mloCount !== 1 ? 's' : ''}</span>
                                  </div>
                                  {branch.nmlsBranchId && (
                                    <div className="text-xs px-2 py-0.5 bg-gray-100 rounded">
                                      NMLS: {branch.nmlsBranchId}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-[#001A5B] transition-colors flex-shrink-0" />
                          </div>
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-2xl font-bold text-[#001A5B]">
            {Object.keys(branchesByState).length}
          </p>
          <p className="text-sm text-gray-600">States</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-[#001A5B]">{branches.length}</p>
          <p className="text-sm text-gray-600">Total Branches</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-[#001A5B]">{totalMLOs}</p>
          <p className="text-sm text-gray-600">Total MLOs</p>
        </div>
      </div>
    </div>
  )
}
