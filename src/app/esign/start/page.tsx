'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Upload, MoreVertical, X, Cloud, Box, BoxIcon, HardDrive } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Participant {
  id: string
  type: 'moderator' | 'signer' | 'borrower' | 'cc' | 'notary'
  name: string
  email: string
  phone: string
  addedFrom?: 'contacts'
  countryCode?: string
}

export default function StartESignPage() {
  const [files, setFiles] = useState<File[]>([])
  const [signingOrder, setSigningOrder] = useState(false)
  const [participants, setParticipants] = useState<Participant[]>([
    {
      id: '1',
      type: 'moderator',
      name: 'Chaya Poltrik (Me)',
      email: 'chaya@company.com',
      phone: '+11231231234',
      countryCode: 'US'
    }
  ])
  const [notaryDetails, setNotaryDetails] = useState({
    title: '',
    jurisdiction: 'New York',
    licenseNumber: '',
    expiryDate: '',
    seal: '',
    isWitness: false
  })

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const droppedFiles = Array.from(e.dataTransfer.files)
    setFiles([...files, ...droppedFiles])
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files)
      setFiles([...files, ...selectedFiles])
    }
  }

  const addParticipant = (type: 'signer' | 'borrower' | 'cc') => {
    const newParticipant: Participant = {
      id: (participants.length + 1).toString(),
      type,
      name: '',
      email: '',
      phone: '',
      countryCode: 'US'
    }
    setParticipants([...participants, newParticipant])
  }

  const removeParticipant = (id: string) => {
    setParticipants(participants.filter(p => p.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-[1400px] mx-auto px-6 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/esign" className="text-gray-500 hover:text-gray-700">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <h1 className="text-xl font-semibold">Start an eSign</h1>
            <div className="text-sm text-gray-500 flex items-center space-x-2">
              <span>eSign</span>
              <ArrowLeft className="h-4 w-4 rotate-180" />
              <span>Start an eSign</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        <div className="grid grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="col-span-2 space-y-6">
            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-lg font-medium mb-4">Select Document(s)</h2>
              
              {/* File Upload Area */}
              <div
                className="border-2 border-dashed rounded-lg p-8 text-center"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
              >
                <div className="flex flex-col items-center">
                  <Upload className="h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600 mb-1">Click to upload file or drag and drop</p>
                  <p className="text-xs text-gray-500">Format supported: pdf, doc, docx</p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  onChange={handleFileInput}
                  multiple
                  accept=".pdf,.doc,.docx"
                />
              </div>

              {/* Upload Sources */}
              <div className="flex items-center justify-end mt-4 space-x-2">
                <span className="text-sm text-gray-500">Or upload from:</span>
                <Button variant="outline" size="sm" className="p-1">
                  <HardDrive className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="sm" className="p-1">
                  <BoxIcon className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="sm" className="p-1">
                  <Cloud className="h-5 w-5" />
                </Button>
              </div>

              {/* Document Template List */}
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Document Template Name</h3>
                {['Filename', 'Filename', 'Filename'].map((file, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b">
                    <div className="flex items-center space-x-3">
                      <MoreVertical className="h-4 w-4 text-gray-400 cursor-move" />
                      <span className="text-sm">{file}</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Participants Section */}
            <div className="bg-white rounded-lg border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium">Participants</h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Set Signing Order</span>
                  <Switch
                    checked={signingOrder}
                    onCheckedChange={setSigningOrder}
                  />
                </div>
              </div>

              {/* Participants List */}
              <div className="space-y-4">
                {participants.map((participant) => (
                  <div key={participant.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium capitalize">{participant.type}</h3>
                      {participant.type !== 'moderator' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeParticipant(participant.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <Input
                        placeholder="Name"
                        value={participant.name}
                        readOnly={participant.type === 'moderator'}
                      />
                      <Input
                        placeholder="Email"
                        value={participant.email}
                        readOnly={participant.type === 'moderator'}
                      />
                      <div className="flex space-x-2">
                        <Select defaultValue={participant.countryCode}>
                          <SelectTrigger className="w-24">
                            <SelectValue placeholder="US +1" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="US">US +1</SelectItem>
                            <SelectItem value="UK">UK +44</SelectItem>
                          </SelectContent>
                        </Select>
                        <Input
                          placeholder="Phone"
                          value={participant.phone}
                          readOnly={participant.type === 'moderator'}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {/* Notary Section */}
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium">Notary</h3>
                    <Button variant="ghost" size="sm">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-sm text-gray-600">Notary Title</label>
                      <Input
                        placeholder="Notary Title"
                        value={notaryDetails.title}
                        onChange={(e) => setNotaryDetails({ ...notaryDetails, title: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Notary Jurisdiction</label>
                      <Select defaultValue={notaryDetails.jurisdiction}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select jurisdiction" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="New York">New York</SelectItem>
                          <SelectItem value="California">California</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Notary License Number</label>
                      <Input
                        placeholder="12737121212121212"
                        value={notaryDetails.licenseNumber}
                        onChange={(e) => setNotaryDetails({ ...notaryDetails, licenseNumber: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Notary License Expiry Date</label>
                      <Input
                        type="date"
                        value={notaryDetails.expiryDate}
                        onChange={(e) => setNotaryDetails({ ...notaryDetails, expiryDate: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Seal</label>
                    <Input
                      placeholder="Lorem ipsum dolor imit"
                      value={notaryDetails.seal}
                      onChange={(e) => setNotaryDetails({ ...notaryDetails, seal: e.target.value })}
                    />
                  </div>
                  <div className="mt-4 flex items-center space-x-2">
                    <Switch
                      checked={notaryDetails.isWitness}
                      onCheckedChange={(checked) => setNotaryDetails({ ...notaryDetails, isWitness: checked })}
                    />
                    <span className="text-sm text-gray-600">Set as witness</span>
                  </div>
                </div>

                {/* Add Participant Buttons */}
                <div className="flex space-x-4">
                  <Button
                    variant="outline"
                    onClick={() => addParticipant('signer')}
                    className="text-blue-600 border-blue-600"
                  >
                    Add Another Signer
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => addParticipant('borrower')}
                  >
                    Add Borrower
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => addParticipant('cc')}
                  >
                    Add CC
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-lg font-medium mb-4">Sign Via</h2>
              <div className="flex space-x-4 mb-6">
                <Button variant="outline" className="flex-1">Email</Button>
                <Button variant="outline" className="flex-1">Video Call</Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600">Meeting Title</label>
                  <Input placeholder="eMortgage Closing" />
                </div>
                <div>
                  <label className="text-sm text-gray-600">When</label>
                  <Input type="date" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">Time</label>
                    <Input type="time" placeholder="From" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">&nbsp;</label>
                    <Input type="time" placeholder="To" />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Meeting Purpose (Optional)</label>
                  <Input placeholder="e.g. eMortgage closing" />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Meeting Moderator</label>
                  <div className="flex items-center justify-between">
                    <span>Chaya Poltrik (Me)</span>
                    <Button variant="ghost" size="sm">Change</Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Switch defaultChecked />
                      <span className="text-sm">Send a Notification</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Input className="w-16" defaultValue="30" />
                      <Select defaultValue="minutes">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="minutes">Minutes</SelectItem>
                          <SelectItem value="hours">Hours</SelectItem>
                        </SelectContent>
                      </Select>
                      <span className="text-sm text-gray-500">before meeting starts</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600">Send Via</label>
                    <div className="flex space-x-4">
                      <Button variant="outline" className="flex-1">Email</Button>
                      <Button variant="outline" className="flex-1">Phone</Button>
                      <Button variant="outline" className="flex-1">Both</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end space-x-4 mt-8">
          <Button variant="outline">Cancel</Button>
          <Button>Next</Button>
        </div>
      </div>
    </div>
  )
} 