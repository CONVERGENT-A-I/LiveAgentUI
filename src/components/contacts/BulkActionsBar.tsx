'use client'

import { Download, Trash2, Mail, Tag, X, FileSpreadsheet, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'

interface BulkActionsBarProps {
  selectedCount: number
  onClearSelection: () => void
  onExport: (format: 'csv' | 'excel' | 'pdf') => void
  onDelete: () => void
  onEmail: () => void
  onTag: () => void
  entityType: 'mlo' | 'company' | 'branch'
}

export function BulkActionsBar({
  selectedCount,
  onClearSelection,
  onExport,
  onDelete,
  onEmail,
  onTag,
  entityType
}: BulkActionsBarProps) {
  if (selectedCount === 0) return null

  const entityLabel = entityType === 'mlo' ? 'MLO' : entityType === 'company' ? 'company' : 'branch'
  const entityLabelPlural = entityType === 'mlo' ? 'MLOs' : entityType === 'company' ? 'companies' : 'branches'

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-[#001A5B] text-white rounded-full shadow-2xl px-6 py-4 flex items-center gap-4 animate-in slide-in-from-bottom">
        {/* Selection Count */}
        <div className="flex items-center gap-2 pr-4 border-r border-white/20">
          <span className="font-semibold">{selectedCount}</span>
          <span className="text-sm">
            {selectedCount === 1 ? entityLabel : entityLabelPlural} selected
          </span>
          <button
            onClick={onClearSelection}
            className="p-1 hover:bg-white/10 rounded-full transition-colors"
            title="Clear selection"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Export */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onExport('csv')}>
                <FileText className="h-4 w-4 mr-2" />
                Export as CSV
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onExport('excel')}>
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Export as Excel
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onExport('pdf')}>
                <FileText className="h-4 w-4 mr-2" />
                Export as PDF
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Email */}
          {entityType === 'mlo' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onEmail}
              className="text-white hover:bg-white/10"
            >
              <Mail className="h-4 w-4 mr-2" />
              Email
            </Button>
          )}

          {/* Tag */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onTag}
            className="text-white hover:bg-white/10"
          >
            <Tag className="h-4 w-4 mr-2" />
            Tag
          </Button>

          <div className="w-px h-6 bg-white/20"></div>

          {/* Delete */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            className="text-red-300 hover:text-red-100 hover:bg-red-500/20"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>
    </div>
  )
}
