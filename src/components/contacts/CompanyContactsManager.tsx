'use client'

import { useState } from 'react'
import { Plus, Edit2, Trash2, Mail, Phone, User, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { CompanyContact } from '@/types'

interface CompanyContactsManagerProps {
  contacts: CompanyContact[]
  onAddContact?: () => void
  onEditContact?: (contactId: string) => void
  onDeleteContact?: (contactId: string) => void
  onSetPrimary?: (contactId: string) => void
}

export function CompanyContactsManager({
  contacts,
  onAddContact,
  onEditContact,
  onDeleteContact,
  onSetPrimary
}: CompanyContactsManagerProps) {
  const [sortBy, setSortBy] = useState<'role' | 'name'>('role')

  // Sort contacts
  const sortedContacts = [...contacts].sort((a, b) => {
    if (sortBy === 'role') {
      return a.role.localeCompare(b.role)
    } else {
      const nameA = `${a.firstName} ${a.lastName}`
      const nameB = `${b.firstName} ${b.lastName}`
      return nameA.localeCompare(nameB)
    }
  })

  // Group by role if sorting by role
  const contactsByRole = sortedContacts.reduce((acc, contact) => {
    const role = contact.role
    if (!acc[role]) {
      acc[role] = []
    }
    acc[role].push(contact)
    return acc
  }, {} as Record<string, CompanyContact[]>)

  const getRoleLabel = (role: string) => {
    const labels: Record<string, string> = {
      'ceo': 'CEO/President',
      'head_of_mortgage': 'Head of Mortgage',
      'chief_lending_officer': 'Chief Lending Officer',
      'compliance': 'Compliance Officer',
      'licensing': 'NMLS/Licensing Contact',
      'it_cto': 'IT/CIO/CTO',
      'operations': 'Mortgage Operations',
      'primary_contact': 'Primary Company Contact',
      'other': 'Other'
    }
    return labels[role] || role
  }

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      'ceo': 'bg-purple-100 text-purple-800 border-purple-200',
      'head_of_mortgage': 'bg-blue-100 text-blue-800 border-blue-200',
      'chief_lending_officer': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'compliance': 'bg-red-100 text-red-800 border-red-200',
      'licensing': 'bg-orange-100 text-orange-800 border-orange-200',
      'it_cto': 'bg-cyan-100 text-cyan-800 border-cyan-200',
      'operations': 'bg-green-100 text-green-800 border-green-200',
      'primary_contact': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'other': 'bg-gray-100 text-gray-800 border-gray-200'
    }
    return colors[role] || colors['other']
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
            Company Contacts ({contacts.length})
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Key decision makers and contacts within the company
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'role' | 'name')}
            className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#001A5B]"
          >
            <option value="role">Sort by Role</option>
            <option value="name">Sort by Name</option>
          </select>
          <Button
            onClick={onAddContact}
            className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Contact
          </Button>
        </div>
      </div>

      {/* Contacts List */}
      {contacts.length === 0 ? (
        <div className="text-center py-12 px-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <User className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <h4 className="text-lg font-medium text-gray-900 mb-2">No Company Contacts</h4>
          <p className="text-gray-600 mb-4">
            No company contacts have been added yet.
          </p>
          <Button
            onClick={onAddContact}
            variant="outline"
            className="border-2 border-[#001A5B] text-[#001A5B] hover:bg-[#001A5B] hover:text-white transition-all"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add First Contact
          </Button>
        </div>
      ) : sortBy === 'role' ? (
        // Grouped by Role
        <div className="space-y-6">
          {Object.entries(contactsByRole).map(([role, roleContacts]) => (
            <div key={role}>
              <div className="flex items-center gap-2 mb-3">
                <Badge className={`${getRoleColor(role)} text-sm font-medium`}>
                  {getRoleLabel(role)}
                </Badge>
                <span className="text-sm text-gray-500">({roleContacts.length})</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {roleContacts.map((contact) => (
                  <ContactCard
                    key={contact.id}
                    contact={contact}
                    onEdit={onEditContact}
                    onDelete={onDeleteContact}
                    onSetPrimary={onSetPrimary}
                    getRoleLabel={getRoleLabel}
                    getRoleColor={getRoleColor}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Simple List
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedContacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onEdit={onEditContact}
              onDelete={onDeleteContact}
              onSetPrimary={onSetPrimary}
              getRoleLabel={getRoleLabel}
              getRoleColor={getRoleColor}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface ContactCardProps {
  contact: CompanyContact
  onEdit?: (contactId: string) => void
  onDelete?: (contactId: string) => void
  onSetPrimary?: (contactId: string) => void
  getRoleLabel: (role: string) => string
  getRoleColor: (role: string) => string
}

function ContactCard({ contact, onEdit, onDelete, onSetPrimary, getRoleLabel, getRoleColor }: ContactCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border-2 border-gray-200 p-5 hover:border-[#001A5B] transition-all">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#001A5B] to-[#000d2e] flex items-center justify-center text-white font-semibold">
            {contact.firstName[0]}{contact.lastName[0]}
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              {contact.firstName} {contact.lastName}
              {contact.isPrimary && (
                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              )}
            </h4>
            <p className="text-sm text-gray-600">{contact.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit?.(contact.id)}
            className="p-1.5 text-gray-500 hover:text-[#001A5B] hover:bg-gray-100 rounded transition-colors"
            title="Edit contact"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete?.(contact.id)}
            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
            title="Delete contact"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Role Badge */}
      <div className="mb-3">
        <Badge className={`${getRoleColor(contact.role)} text-xs`}>
          {getRoleLabel(contact.role)}
        </Badge>
      </div>

      {/* Contact Info */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <Mail className="h-4 w-4 text-gray-400" />
          <a href={`mailto:${contact.email}`} className="hover:text-[#001A5B] truncate">
            {contact.email}
          </a>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Phone className="h-4 w-4 text-gray-400" />
          <a href={`tel:${contact.phone}`} className="hover:text-[#001A5B]">
            {contact.phone}
          </a>
        </div>
      </div>

      {/* Actions */}
      {!contact.isPrimary && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onSetPrimary?.(contact.id)}
            className="w-full text-[#001A5B] hover:bg-[#001A5B]/5"
          >
            <Star className="h-4 w-4 mr-2" />
            Set as Primary Contact
          </Button>
        </div>
      )}
    </div>
  )
}
