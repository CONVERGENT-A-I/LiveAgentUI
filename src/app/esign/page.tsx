'use client'

import { Search, FileText, MoreHorizontal, ArrowRight, Calendar, Filter, Check, ChevronDown, Video, Users2, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { format, subDays, subMonths, subQuarters, subYears } from 'date-fns'
import { cn } from '@/lib/utils'

interface Document {
  id: string
  template: string
  assignee: {
    name: string
    avatar: string
  }
  customer: string
  type: 'Email' | 'Video'
  status: 'Awaiting My Signature' | 'Completed' | 'In Progress' | 'Expiring Soon' | 'Draft' | 'Expired'
  updated: string
}

interface Assignee {
  id: string
  name: string
  avatar: string
  selected?: boolean
}

interface Customer {
  id: string
  name: string
  avatar: string
}

interface Status {
  id: string
  name: string
  color: string
  icon: JSX.Element
}

interface Template {
  id: string
  name: string
  type: 'document' | 'template'
}

interface DocumentType {
  id: string
  name: string
  icon: 'email' | 'video'
}

interface DateRange {
  id: string
  name: string
  getValue: () => { start: Date; end: Date }
}

const documents: Document[] = [
  {
    id: '1H128',
    template: 'Attorney Engagement Letter, +2',
    assignee: { name: 'Alton', avatar: '/avatars/alton.jpg' },
    customer: 'Andrew Ward',
    type: 'Email',
    status: 'Awaiting My Signature',
    updated: 'Thu, March 2, 2022'
  },
  {
    id: '1H129',
    template: 'Mutual NDA',
    assignee: { name: 'Amy', avatar: '/avatars/amy.jpg' },
    customer: 'Mike Males',
    type: 'Video',
    status: 'Completed',
    updated: 'Thu, March 2, 2022'
  },
  {
    id: '1H130',
    template: 'Credit Check Approval',
    assignee: { name: 'Alton', avatar: '/avatars/alton.jpg' },
    customer: 'Windy Maron',
    type: 'Email',
    status: 'In Progress',
    updated: 'Thu, March 2, 2022'
  }
]

const dateRanges: DateRange[] = [
  {
    id: '1',
    name: 'Last Day',
    getValue: () => ({
      start: subDays(new Date(), 1),
      end: new Date()
    })
  },
  {
    id: '2',
    name: 'Last 15 Days',
    getValue: () => ({
      start: subDays(new Date(), 15),
      end: new Date()
    })
  },
  {
    id: '3',
    name: 'Last 30 Days',
    getValue: () => ({
      start: subDays(new Date(), 30),
      end: new Date()
    })
  },
  {
    id: '4',
    name: 'Last Quarter',
    getValue: () => ({
      start: subQuarters(new Date(), 1),
      end: new Date()
    })
  },
  {
    id: '5',
    name: 'Last Year',
    getValue: () => ({
      start: subYears(new Date(), 1),
      end: new Date()
    })
  }
]

const assignees: Assignee[] = [
  { id: '1', name: 'Amy Thompson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amy.svg' },
  { id: '2', name: 'Shawn Mike', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shawn.svg' },
  { id: '3', name: 'Mike Males', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike.svg' },
  { id: '4', name: 'Alton Sharon', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alton.svg' },
  { id: '5', name: 'Shawn Mike', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sawn.svg' },
  { id: '6', name: 'Mike Males', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike.svg' }
]

const customers: Customer[] = [
  { id: '1', name: 'Andrew Ward', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Andrew.svg' },
  { id: '2', name: 'Mike Males', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike.svg' },
  { id: '3', name: 'Windy Maron', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Windey.svg' },
  { id: '4', name: 'Mark Alan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mark.svg' }
]

const statuses: Status[] = [
  { id: '1', name: 'Awaiting My Signature', color: 'purple', icon: <div className="w-2 h-2 rounded-full bg-purple-500" /> },
  { id: '2', name: 'Completed', color: 'green', icon: <div className="w-2 h-2 rounded-full bg-green-500" /> },
  { id: '3', name: 'In Progress', color: 'blue', icon: <div className="w-2 h-2 rounded-full bg-blue-500" /> },
  { id: '4', name: 'Expiring Soon', color: 'yellow', icon: <div className="w-2 h-2 rounded-full bg-yellow-500" /> },
  { id: '5', name: 'Draft', color: 'gray', icon: <div className="w-2 h-2 rounded-full bg-gray-500" /> },
  { id: '6', name: 'Expired', color: 'red', icon: <div className="w-2 h-2 rounded-full bg-red-500" /> }
]

const templates: Template[] = [
  { id: '1', name: 'Attorney Engagement Letter', type: 'template' },
  { id: '2', name: 'Mutual NDA', type: 'template' },
  { id: '3', name: 'Credit Check Approval', type: 'document' }
]

const documentTypes: DocumentType[] = [
  { id: '1', name: 'Email', icon: 'email' },
  { id: '2', name: 'Video', icon: 'video' }
]

export default function ESignPage() {
  const [showAssigneeFilter, setShowAssigneeFilter] = useState(false)
  const [assigneeSearch, setAssigneeSearch] = useState('')
  const [selectedAssignees, setSelectedAssignees] = useState<Assignee[]>([])

  const [showCustomerFilter, setShowCustomerFilter] = useState(false)
  const [customerSearch, setCustomerSearch] = useState('')
  const [selectedCustomers, setSelectedCustomers] = useState<Customer[]>([])

  const [showStatusFilter, setShowStatusFilter] = useState(false)
  const [selectedStatuses, setSelectedStatuses] = useState<Status[]>([])

  const [showTemplateFilter, setShowTemplateFilter] = useState(false)
  const [templateSearch, setTemplateSearch] = useState('')
  const [selectedTemplates, setSelectedTemplates] = useState<Template[]>([])

  const [showTypeFilter, setShowTypeFilter] = useState(false)
  const [selectedTypes, setSelectedTypes] = useState<DocumentType[]>([])

  const [showDateFilter, setShowDateFilter] = useState(false)
  const [selectedDateRange, setSelectedDateRange] = useState<DateRange | null>(
    dateRanges.find(range => range.name === 'Last 30 Days') || null
  )
  const [customDateRange, setCustomDateRange] = useState<{
    start: Date | null
    end: Date | null
  }>({
    start: null,
    end: null
  })
  const [showCustomDatePicker, setShowCustomDatePicker] = useState(false)

  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredAssignees = assignees.filter(assignee => 
    assignee.name.toLowerCase().includes(assigneeSearch.toLowerCase())
  )

  const filteredCustomers = customers.filter(customer => 
    customer.name.toLowerCase().includes(customerSearch.toLowerCase())
  )

  const filteredTemplates = templates.filter(template => 
    template.name.toLowerCase().includes(templateSearch.toLowerCase())
  )

  const toggleAssignee = (assignee: Assignee) => {
    setSelectedAssignees(prev => {
      const isSelected = prev.find(a => a.id === assignee.id)
      if (isSelected) {
        return prev.filter(a => a.id !== assignee.id)
      } else {
        return [...prev, assignee]
      }
    })
  }

  const toggleCustomer = (customer: Customer) => {
    setSelectedCustomers(prev => {
      const isSelected = prev.find(c => c.id === customer.id)
      if (isSelected) {
        return prev.filter(c => c.id !== customer.id)
      } else {
        return [...prev, customer]
      }
    })
  }

  const toggleStatus = (status: Status) => {
    setSelectedStatuses(prev => {
      const isSelected = prev.find(s => s.id === status.id)
      if (isSelected) {
        return prev.filter(s => s.id !== status.id)
      } else {
        return [...prev, status]
      }
    })
  }

  const toggleTemplate = (template: Template) => {
    setSelectedTemplates(prev => {
      const isSelected = prev.find(t => t.id === template.id)
      if (isSelected) {
        return prev.filter(t => t.id !== template.id)
      } else {
        return [...prev, template]
      }
    })
  }

  const toggleType = (type: DocumentType) => {
    setSelectedTypes(prev => {
      const isSelected = prev.find(t => t.id === type.id)
      if (isSelected) {
        return prev.filter(t => t.id !== type.id)
      } else {
        return [...prev, type]
      }
    })
  }

  const clearFilters = () => {
    setSelectedAssignees([])
    setSelectedCustomers([])
    setSelectedStatuses([])
    setSelectedTemplates([])
    setSelectedTypes([])
    setAssigneeSearch('')
    setCustomerSearch('')
    setTemplateSearch('')
  }

  const closeAllDropdowns = () => {
    setShowAssigneeFilter(false)
    setShowCustomerFilter(false)
    setShowStatusFilter(false)
    setShowTemplateFilter(false)
    setShowTypeFilter(false)
  }

  const handleDateRangeSelect = (range: DateRange) => {
    if (range.name === 'Custom Dates') {
      setShowCustomDatePicker(true)
    } else {
      setSelectedDateRange(range)
      setShowCustomDatePicker(false)
      setShowDateFilter(false)
    }
  }

  const handleCustomDateSubmit = () => {
    if (customDateRange.start && customDateRange.end) {
      setShowCustomDatePicker(false)
      setShowDateFilter(false)
    }
  }

  const formatDateRange = ({ start, end }: { start: Date; end: Date }) => {
    return `${format(start, 'MMM d, yyyy')} - ${format(end, 'MMM d, yyyy')}`
  }

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = searchQuery === '' || 
      doc.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.template.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.assignee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.status.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesAssignee = selectedAssignees.length === 0 || 
      selectedAssignees.some(a => a.name === doc.assignee.name)

    const matchesCustomer = selectedCustomers.length === 0 || 
      selectedCustomers.some(c => c.name === doc.customer)

    const matchesStatus = selectedStatuses.length === 0 || 
      selectedStatuses.some(s => s.name === doc.status)

    const matchesTemplate = selectedTemplates.length === 0 || 
      selectedTemplates.some(t => doc.template.includes(t.name))

    const matchesType = selectedTypes.length === 0 || 
      selectedTypes.some(t => t.name === doc.type)

    return matchesSearch && matchesAssignee && matchesCustomer && 
           matchesStatus && matchesTemplate && matchesType
  })

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50">
      <div className="border-b border-gray-200 bg-white shadow-sm">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-2xl font-semibold text-[#001A5B] flex items-center">
                <span className="w-1 h-8 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                eSign
              </h1>
              <p className="text-sm text-gray-500 ml-4">Templates & Documents</p>
            </div>
          </div>
        </div>
      </div>

      {/* Header Actions */}
      <div className="grid grid-cols-2 gap-4 p-6">
        <Link href="/esign/start" className="block">
          <Button
            className="flex items-center justify-between p-6 w-full bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white rounded-xl hover:shadow-lg transition-all"
            variant="ghost"
          >
            <div className="flex items-center">
              <FileText className="h-6 w-6 mr-3" />
              <div>
                <div className="text-lg font-semibold">Start an eSign</div>
              </div>
            </div>
            <ArrowRight className="h-5 w-5" />
          </Button>
        </Link>

        <Link href="/esign/templates" className="block">
          <Button
            className="flex items-center justify-between p-6 w-full bg-white text-[#001A5B] rounded-xl hover:shadow-lg transition-all border-2 border-[#001A5B]/30 hover:border-[#001A5B]/50 shadow-sm"
            variant="ghost"
          >
            <div className="flex items-center">
              <FileText className="h-6 w-6 mr-3" />
              <div>
                <div className="text-lg font-semibold">Templates</div>
              </div>
            </div>
            <ArrowRight className="h-5 w-5" />
          </Button>
        </Link>
      </div>

      {/* Main Content */}
      <div className="px-6">

        {/* Search and Date Filter */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search document, assignee, customer"
              className="w-full pl-10 pr-4 py-2.5 border border-[#001A5B]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001A5B]/50 focus:border-transparent transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Date Filter */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center space-x-2 border-[#E2E7F0] hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
              onClick={() => {
                closeAllDropdowns()
                setShowDateFilter(!showDateFilter)
              }}
            >
              <Calendar className="h-4 w-4 text-[#001A5B]" />
              <span>
                {selectedDateRange
                  ? selectedDateRange.name
                  : customDateRange.start && customDateRange.end
                  ? formatDateRange({ start: customDateRange.start, end: customDateRange.end })
                  : 'Last 30 Days'}
              </span>
              <ChevronDown className="h-4 w-4" />
            </Button>

            {showDateFilter && (
              <div className="absolute right-0 z-10 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200">
                <div className="p-2">
                  {dateRanges.map((range) => (
                    <div
                      key={range.id}
                      className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleDateRangeSelect(range)}
                    >
                      <span className="text-sm">{range.name}</span>
                      {selectedDateRange?.id === range.id && (
                        <Check className="h-4 w-4 ml-auto text-blue-500" />
                      )}
                    </div>
                  ))}
                  <div
                    className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer border-t border-gray-200 mt-2"
                    onClick={() => setShowCustomDatePicker(true)}
                  >
                    <span className="text-sm">Custom Dates</span>
                  </div>
                </div>
              </div>
            )}

            {showCustomDatePicker && (
              <div className="absolute right-0 z-10 mt-2 w-96 bg-white rounded-lg shadow-lg border border-gray-200">
                <div className="p-4">
                  <h3 className="text-sm font-medium mb-4">Select Date Range</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Start Date</label>
                      <input
                        type="date"
                        className="w-full border border-gray-200 rounded-md px-3 py-2"
                        value={customDateRange.start ? format(customDateRange.start, 'yyyy-MM-dd') : ''}
                        onChange={(e) =>
                          setCustomDateRange(prev => ({
                            ...prev,
                            start: e.target.value ? new Date(e.target.value) : null
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">End Date</label>
                      <input
                        type="date"
                        className="w-full border border-gray-200 rounded-md px-3 py-2"
                        value={customDateRange.end ? format(customDateRange.end, 'yyyy-MM-dd') : ''}
                        onChange={(e) =>
                          setCustomDateRange(prev => ({
                            ...prev,
                            end: e.target.value ? new Date(e.target.value) : null
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="flex justify-end mt-4 space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setShowCustomDatePicker(false)
                        setCustomDateRange({ start: null, end: null })
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleCustomDateSubmit}
                      disabled={!customDateRange.start || !customDateRange.end}
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Button variant="outline" size="sm" className="border-[#E2E7F0] hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all">
            Export
          </Button>

          <Button 
            variant="outline" 
            size="sm" 
            className="flex items-center space-x-2 border-[#E2E7F0] hover:border-[#001A5B]/50 hover:bg-[#001A5B]/5 transition-all"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className={cn("h-4 w-4", showFilters && "text-[#001A5B]")} />
            <span>Filters</span>
            {(selectedAssignees.length > 0 || selectedCustomers.length > 0 || 
              selectedStatuses.length > 0 || selectedTemplates.length > 0 || 
              selectedTypes.length > 0) && (
              <div className="w-5 h-5 rounded-full bg-[#001A5B] text-white text-xs flex items-center justify-center font-semibold">
                {[selectedAssignees.length, selectedCustomers.length, selectedStatuses.length, 
                  selectedTemplates.length, selectedTypes.length]
                  .filter(length => length > 0).length}
              </div>
            )}
          </Button>
        </div>

        {/* Filter Tags */}
        {showFilters && (
          <div className="flex items-center space-x-4 mb-6">
            {/* Assignee Filter */}
            <div className="relative">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Assignee:</span>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2"
                  onClick={() => {
                    setShowAssigneeFilter(!showAssigneeFilter)
                    setShowCustomerFilter(false)
                  }}
                >
                  <span>{selectedAssignees.length ? `${selectedAssignees.length} selected` : 'All'}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>

              {showAssigneeFilter && (
                <div className="absolute z-10 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200">
                  <div className="p-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search name"
                        className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={assigneeSearch}
                        onChange={(e) => setAssigneeSearch(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="max-h-64 overflow-y-auto">
                    {filteredAssignees.map((assignee) => (
                      <div
                        key={assignee.id}
                        className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                        onClick={() => toggleAssignee(assignee)}
                      >
                        <div className="flex items-center flex-1">
                          <div className="w-8 h-8 relative">
                            <Image
                              src={assignee.avatar}
                              alt={assignee.name}
                              width={32}
                              height={32}
                              className="rounded-full"
                            />
                          </div>
                          <span className="ml-3 text-sm">{assignee.name}</span>
                        </div>
                        <div className={`w-5 h-5 border rounded-sm flex items-center justify-center
                          ${selectedAssignees.find(a => a.id === assignee.id) ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
                          {selectedAssignees.find(a => a.id === assignee.id) && (
                            <Check className="h-3 w-3 text-white" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Customer Filter */}
            <div className="relative">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Customer:</span>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2"
                  onClick={() => {
                    setShowCustomerFilter(!showCustomerFilter)
                    setShowAssigneeFilter(false)
                  }}
                >
                  <span>{selectedCustomers.length ? `${selectedCustomers.length} selected` : 'All'}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>

              {showCustomerFilter && (
                <div className="absolute z-10 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200">
                  <div className="p-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search name"
                        className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={customerSearch}
                        onChange={(e) => setCustomerSearch(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="max-h-64 overflow-y-auto">
                    {filteredCustomers.map((customer) => (
                      <div
                        key={customer.id}
                        className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                        onClick={() => toggleCustomer(customer)}
                      >
                        <div className="flex items-center flex-1">
                          <div className="w-8 h-8 relative">
                            <Image
                              src={customer.avatar}
                              alt={customer.name}
                              width={32}
                              height={32}
                              className="rounded-full"
                            />
                          </div>
                          <span className="ml-3 text-sm">{customer.name}</span>
                        </div>
                        <div className={`w-5 h-5 border rounded-sm flex items-center justify-center
                          ${selectedCustomers.find(c => c.id === customer.id) ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
                          {selectedCustomers.find(c => c.id === customer.id) && (
                            <Check className="h-3 w-3 text-white" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {selectedCustomers.length > 0 && (
                    <div className="p-2 border-t border-gray-200 flex justify-between">
                      <span className="text-sm text-gray-600">{selectedCustomers.length} Selected</span>
                      <button
                        className="text-sm text-blue-600 hover:text-blue-800"
                        onClick={() => setSelectedCustomers([])}
                      >
                        Clear All
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Templates & Documents Filter */}
            <div className="relative">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Templates & Documents:</span>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2"
                  onClick={() => {
                    closeAllDropdowns()
                    setShowTemplateFilter(!showTemplateFilter)
                  }}
                >
                  <span>{selectedTemplates.length ? `${selectedTemplates.length} selected` : 'All'}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>

              {showTemplateFilter && (
                <div className="absolute z-10 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200">
                  <div className="p-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search templates..."
                        className="w-full pl-8 pr-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={templateSearch}
                        onChange={(e) => setTemplateSearch(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="max-h-64 overflow-y-auto">
                    {filteredTemplates.map((template) => (
                      <div
                        key={template.id}
                        className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                        onClick={() => toggleTemplate(template)}
                      >
                        <div className="flex items-center flex-1">
                          <FileText className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm">{template.name}</span>
                        </div>
                        <div className={`w-5 h-5 border rounded-sm flex items-center justify-center
                          ${selectedTemplates.find(t => t.id === template.id) ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
                          {selectedTemplates.find(t => t.id === template.id) && (
                            <Check className="h-3 w-3 text-white" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Status Filter */}
            <div className="relative">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Status:</span>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2"
                  onClick={() => {
                    closeAllDropdowns()
                    setShowStatusFilter(!showStatusFilter)
                  }}
                >
                  <span>{selectedStatuses.length ? `${selectedStatuses.length} selected` : 'All'}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>

              {showStatusFilter && (
                <div className="absolute z-10 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200">
                  <div className="max-h-64 overflow-y-auto p-2">
                    {statuses.map((status) => (
                      <div
                        key={status.id}
                        className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                        onClick={() => toggleStatus(status)}
                      >
                        <div className="flex items-center flex-1">
                          {status.icon}
                          <span className="ml-2 text-sm">{status.name}</span>
                        </div>
                        <div className={`w-5 h-5 border rounded-sm flex items-center justify-center
                          ${selectedStatuses.find(s => s.id === status.id) ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
                          {selectedStatuses.find(s => s.id === status.id) && (
                            <Check className="h-3 w-3 text-white" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Type Filter */}
            <div className="relative">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Type:</span>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2"
                  onClick={() => {
                    closeAllDropdowns()
                    setShowTypeFilter(!showTypeFilter)
                  }}
                >
                  <span>{selectedTypes.length ? `${selectedTypes.length} selected` : 'Email & Video'}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>

              {showTypeFilter && (
                <div className="absolute z-10 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200">
                  <div className="max-h-64 overflow-y-auto p-2">
                    {documentTypes.map((type) => (
                      <div
                        key={type.id}
                        className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                        onClick={() => toggleType(type)}
                      >
                        <div className="flex items-center flex-1">
                          {type.icon === 'email' ? (
                            <FileText className="h-4 w-4 text-gray-400 mr-2" />
                          ) : (
                            <Video className="h-4 w-4 text-gray-400 mr-2" />
                          )}
                          <span className="text-sm">{type.name}</span>
                        </div>
                        <div className={`w-5 h-5 border rounded-sm flex items-center justify-center
                          ${selectedTypes.find(t => t.id === type.id) ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
                          {selectedTypes.find(t => t.id === type.id) && (
                            <Check className="h-3 w-3 text-white" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Clear All Button */}
            {(selectedAssignees.length > 0 || selectedCustomers.length > 0 || 
              selectedStatuses.length > 0 || selectedTemplates.length > 0 || 
              selectedTypes.length > 0) && (
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-600"
                onClick={clearFilters}
              >
                Clear All
              </Button>
            )}
          </div>
        )}

        {/* Documents Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <table className="w-full">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">Template / Document</th>
                <th className="px-4 py-3 text-left">Assignee</th>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Updated</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredDocuments.map((doc, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-500">
                    <Link href={`/esign/${doc.id}`} className="text-blue-600 hover:text-blue-800">
                      {doc.id}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/esign/${doc.id}`} className="flex items-center hover:text-blue-600">
                      <FileText className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{doc.template}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs">
                        {doc.assignee.name[0]}
                      </div>
                      <span className="ml-2 text-sm text-gray-900">{doc.assignee.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">{doc.customer}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center">
                      {doc.type === 'Email' ? (
                        <FileText className="h-4 w-4 text-gray-400" />
                      ) : (
                        <FileText className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                      ${doc.status === 'Completed' ? 'bg-green-100 text-green-800' : ''}
                      ${doc.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : ''}
                      ${doc.status === 'Awaiting My Signature' ? 'bg-purple-100 text-purple-800' : ''}
                      ${doc.status === 'Expiring Soon' ? 'bg-yellow-100 text-yellow-800' : ''}
                      ${doc.status === 'Draft' ? 'bg-gray-100 text-gray-800' : ''}
                      ${doc.status === 'Expired' ? 'bg-red-100 text-red-800' : ''}
                    `}>
                      {doc.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{doc.updated}</td>
                  <td className="px-4 py-3">
                    <Link href={`/esign/${doc.id}`}>
                      <Button variant="ghost" size="sm" className="rounded-full w-8 h-8 p-0">
                        <MoreHorizontal className="h-4 w-4 text-gray-400" />
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              {`${Math.min(filteredDocuments.length, 1)} - ${Math.min(filteredDocuments.length, 10)}/${filteredDocuments.length}`}
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">&lt;</Button>
              <Button variant="outline" size="sm">&gt;</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 