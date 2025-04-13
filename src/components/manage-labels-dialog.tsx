import { X, Pencil, Trash2, Plus, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog'

interface Label {
  id: string
  name: string
  color: string
}

const colors = [
  { name: 'Yellow', value: 'bg-yellow-50' },
  { name: 'Green', value: 'bg-green-50' },
  { name: 'Blue', value: 'bg-blue-50' },
  { name: 'Purple', value: 'bg-purple-50' },
  { name: 'Pink', value: 'bg-pink-50' }
]

const labels: Label[] = [
  { id: '1', name: 'eMortgage', color: 'bg-yellow-50' },
  { id: '2', name: 'eSign', color: 'bg-green-50' },
  { id: '3', name: 'Loan', color: 'bg-blue-50' },
  { id: '4', name: 'Label', color: 'bg-purple-50' },
  { id: '5', name: 'Label', color: 'bg-pink-50' },
  { id: '6', name: 'Label', color: 'bg-yellow-50' },
  { id: '7', name: 'Label', color: 'bg-purple-50' },
  { id: '8', name: 'Label', color: 'bg-green-50' }
]

export function ManageLabelsDialog() {
  const [isAddingLabel, setIsAddingLabel] = useState(false)
  const [newLabelName, setNewLabelName] = useState('')
  const [selectedColor, setSelectedColor] = useState(colors[0].value)
  const [labelsList, setLabelsList] = useState<Label[]>(labels)

  const handleAddLabel = () => {
    if (newLabelName.trim()) {
      const newLabel: Label = {
        id: (labelsList.length + 1).toString(),
        name: newLabelName.trim(),
        color: selectedColor
      }
      setLabelsList([...labelsList, newLabel])
      setNewLabelName('')
      setSelectedColor(colors[0].value)
      setIsAddingLabel(false)
    }
  }

  const handleDeleteLabel = (id: string) => {
    setLabelsList(labelsList.filter(label => label.id !== id))
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="text-[#2B4465]">
          Manage Labels
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Manage Labels</DialogTitle>
            <DialogClose asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <X className="h-4 w-4" />
              </Button>
            </DialogClose>
          </div>
        </DialogHeader>
        <div className="space-y-4">
          {isAddingLabel ? (
            <div className="space-y-4">
              <Input
                placeholder="Label name"
                value={newLabelName}
                onChange={(e) => setNewLabelName(e.target.value)}
                className="w-full"
              />
              <div className="space-y-2">
                <label className="text-sm text-gray-500">Color</label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setSelectedColor(color.value)}
                      className={`w-8 h-8 rounded ${color.value} border border-gray-200 flex items-center justify-center`}
                    >
                      {selectedColor === color.value && (
                        <Check className="h-4 w-4 text-gray-600" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex space-x-2">
                <Button 
                  onClick={handleAddLabel}
                  className="bg-[#2B4465] hover:bg-[#1a2a3f] text-white"
                >
                  Add Label
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={() => setIsAddingLabel(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button 
              variant="ghost" 
              className="w-full justify-start text-[#2B4465] hover:text-[#2B4465] hover:bg-gray-100"
              onClick={() => setIsAddingLabel(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Label
            </Button>
          )}
          <div className="space-y-2">
            {labelsList.map((label) => (
              <div 
                key={label.id}
                className={`flex items-center justify-between p-2 rounded ${label.color}`}
              >
                <span>{label.name}</span>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-700">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-gray-500 hover:text-red-600"
                    onClick={() => handleDeleteLabel(label.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
} 