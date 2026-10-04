'use client'

import { Search, Plus, Filter, ArrowUpRight, Clock, BarChart2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useState } from 'react'
import { AddLeadModal, LeadFormData } from '@/components/add-lead-modal'

interface Lead {
  name: string
  email: string
  phone: string
  status: 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Negotiation'
  source: string
  lastContact: string
  avatar?: string
}

const leads: Lead[] = [
  {
    name: 'John Smith',
    email: 'john.smith@example.com',
    phone: '+1 (555) 123-4567',
    status: 'New',
    source: 'Website',
    lastContact: '2h ago',
    avatar: 'https://picsum.photos/id/1015/40/40'
  },
  {
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    phone: '+1 (555) 234-5678',
    status: 'Qualified',
    source: 'Referral',
    lastContact: '1d ago',
    avatar: 'https://picsum.photos/id/1014/40/40'
  },
  {
    name: 'Michael Brown',
    email: 'm.brown@example.com',
    phone: '+1 (555) 345-6789',
    status: 'Proposal',
    source: 'LinkedIn',
    lastContact: '3d ago',
    avatar: 'https://picsum.photos/id/1013/40/40'
  }
]

const stats = [
  { label: 'Total Leads', value: '2,543', change: '+12.3%', trend: 'up' },
  { label: 'Conversion Rate', value: '15.2%', change: '+3.1%', trend: 'up' },
  { label: 'Average Deal Size', value: '$45,678', change: '-2.4%', trend: 'down' },
  { label: 'Revenue', value: '$1.2M', change: '+15.8%', trend: 'up' }
]

export default function CRMPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [leadsList, setLeadsList] = useState<Lead[]>(leads)

  const handleAddLead = (newLead: LeadFormData) => {
    const lead: Lead = {
      name: newLead.name,
      email: newLead.email,
      phone: newLead.phone,
      status: newLead.status,
      source: newLead.source,
      lastContact: 'Just now',
      avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 1000)}/40/40`
    }
    setLeadsList(prev => [lead, ...prev])
    console.log('New lead added:', lead)
  }

  const filteredLeads = leadsList.filter(lead => {
    const searchLower = searchQuery.toLowerCase()
    return (
      lead.name.toLowerCase().includes(searchLower) ||
      lead.email.toLowerCase().includes(searchLower) ||
      lead.phone.includes(searchQuery) ||
      lead.status.toLowerCase().includes(searchLower) ||
      lead.source.toLowerCase().includes(searchLower)
    )
  })
  return (
    <div className="flex h-full">
      <AddLeadModal 
        open={showAddModal} 
        onOpenChange={setShowAddModal}
        onSave={handleAddLead}
      />
      
      <div className="flex-1 bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50 overflow-y-auto">
        {/* Header Section */}
        <div className="border-b border-gray-200 bg-white shadow-sm">
          <div className="px-6 py-4">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h1 className="text-2xl font-semibold text-[#001A5B] flex items-center">
                  <span className="w-1 h-8 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                  CRM
                </h1>
                <p className="text-sm text-gray-500 ml-4">{filteredLeads.length} leads</p>
              </div>
              <div className="flex space-x-2">
                <Button 
                  className="flex items-center space-x-2 bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
                  onClick={() => setShowAddModal(true)}
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Lead</span>
                </Button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search leads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-[#001A5B]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001A5B]/50 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="px-6 py-6">
          <h2 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-5 rounded-xl border border-[#E2E7F0] shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <h3 className="text-2xl font-bold text-[#001A5B] mt-2">{stat.value}</h3>
                  </div>
                  <div className={`flex items-center ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <ArrowUpRight className={`h-4 w-4 ${
                      stat.trend === 'down' ? 'rotate-180' : ''
                    }`} />
                    <span className="text-sm font-semibold ml-1">{stat.change}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leads Table */}
        <div className="px-6 pb-6">
          <h2 className="text-lg font-semibold text-[#001A5B] mb-4 flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Leads
          </h2>
          <div className="bg-white rounded-xl border border-[#E2E7F0] shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
            {/* Leads Table bleibt unverändert */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Source
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Last Contact
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {filteredLeads.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <Search className="h-12 w-12 text-gray-300 mb-3" />
                          <p className="text-gray-500">No leads found matching "{searchQuery}"</p>
                          <p className="text-sm text-gray-400 mt-1">Try adjusting your search</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredLeads.map((lead, index) => (
                    <tr key={index} className="hover:bg-[#001A5B]/5 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Image
                            src={lead.avatar || 'https://picsum.photos/id/1016/40/40'}
                            alt={lead.name}
                            width={40}
                            height={40}
                            className="rounded-full"
                          />
                          <div className="ml-4">
                            <div className="text-sm font-semibold text-[#001A5B]">{lead.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{lead.email}</div>
                        <div className="text-sm text-gray-500">{lead.phone}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold
                          ${lead.status === 'New' ? 'bg-green-100 text-green-700' : ''}
                          ${lead.status === 'Qualified' ? 'bg-[#001A5B]/10 text-[#001A5B]' : ''}
                          ${lead.status === 'Proposal' ? 'bg-yellow-100 text-yellow-700' : ''}
                        `}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {lead.source}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1.5 text-gray-400" />
                          {lead.lastContact}
                        </div>
                      </td>
                    </tr>
                  ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 