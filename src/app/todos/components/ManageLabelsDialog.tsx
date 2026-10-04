'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { X } from 'lucide-react'
import type { Label } from '../types'

interface ManageLabelsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  labels: Label[]
  onAddLabel: (label: Omit<Label, 'id'>) => void
  onUpdateLabel: (id: string, label: Partial<Label>) => void
  onDeleteLabel: (id: string) => void
}

const LABEL_COLORS = [
  '#FFE4E1', // Pastel Red
  '#E0FFE0', // Pastel Green
  '#E0E0FF', // Pastel Blue
  '#FFE0FF', // Pastel Purple
  '#FFE4C4', // Pastel Orange
  '#FFFACD', // Pastel Yellow
  '#E6E6FA', // Lavender
  '#F0FFF0', // Honeydew
  '#F0FFFF', // Azure
  '#FFF0F5', // Lavender Blush
  '#F5F5DC', // Beige
  '#F0F8FF', // Alice Blue
]

export function ManageLabelsDialog({
  open,
  onOpenChange,
  labels,
  onAddLabel,
  onUpdateLabel,
  onDeleteLabel,
}: ManageLabelsDialogProps) {
  const [newLabelName, setNewLabelName] = useState('')
  const [selectedColor, setSelectedColor] = useState(LABEL_COLORS[0])
  const [editingLabel, setEditingLabel] = useState<Label | null>(null)

  const handleAddLabel = () => {
    if (newLabelName.trim()) {
      onAddLabel({
        name: newLabelName,
        color: selectedColor,
      })
      setNewLabelName('')
      setSelectedColor(LABEL_COLORS[0])
    }
  }

  const handleUpdateLabel = () => {
    if (editingLabel && editingLabel.name.trim()) {
      onUpdateLabel(editingLabel.id, {
        name: editingLabel.name,
        color: editingLabel.color,
      })
      setEditingLabel(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="relative pb-4 border-b border-[#E2E7F0]">
          <div className="flex items-center space-x-2">
            <div className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full"></div>
            <DialogTitle className="text-gray-900">Manage Labels</DialogTitle>
          </div>
        </DialogHeader>

        {/* Add New Label Section */}
        <div className="space-y-4 mb-6 pt-4">
          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">Label Name</div>
            <Input
              value={newLabelName}
              onChange={(e) => setNewLabelName(e.target.value)}
              placeholder="Enter label name"
              className="w-full border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
            />
          </div>

          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">Label Color</div>
            <div className="grid grid-cols-6 gap-2">
              {LABEL_COLORS.map((color) => (
                <button
                  key={color}
                  className={`w-full aspect-square rounded-lg border-2 transition-all ${
                    selectedColor === color ? 'border-[#001A5B] shadow-sm' : 'border-[#E2E7F0] hover:border-gray-300'
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                />
              ))}
            </div>
          </div>

          <Button 
            onClick={handleAddLabel} 
            className="w-full bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-md transition-shadow"
          >
            Add Label
          </Button>
        </div>

        {/* Existing Labels List */}
        <div className="space-y-2 pt-4 border-t border-[#E2E7F0]">
          <div className="text-sm font-medium text-gray-900">Existing Labels</div>
          {labels.map((label) => (
            <div
              key={label.id}
              className="flex items-center justify-between p-3 rounded-lg border border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all"
            >
              {editingLabel?.id === label.id ? (
                <div className="flex-1 flex items-center space-x-2">
                  <Input
                    value={editingLabel.name}
                    onChange={(e) =>
                      setEditingLabel({ ...editingLabel, name: e.target.value })
                    }
                    className="flex-1 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
                  />
                  <div className="grid grid-cols-6 gap-1">
                    {LABEL_COLORS.map((color) => (
                      <button
                        key={color}
                        className={`w-6 h-6 rounded-lg border-2 transition-all ${
                          editingLabel.color === color ? 'border-[#001A5B]' : 'border-[#E2E7F0]'
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => setEditingLabel({ ...editingLabel, color })}
                      />
                    ))}
                  </div>
                  <Button 
                    size="sm" 
                    onClick={handleUpdateLabel}
                    className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-md transition-shadow"
                  >
                    Save
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-4 h-4 rounded border border-[#E2E7F0]"
                      style={{ backgroundColor: label.color }}
                    />
                    <span className="text-sm text-gray-900">{label.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingLabel(label)}
                      className="hover:bg-[#001A5B]/5 hover:text-[#001A5B] transition-colors"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteLabel(label.id)}
                      className="hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
} 