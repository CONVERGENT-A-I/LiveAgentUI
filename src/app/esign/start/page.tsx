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
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-slate-50 to-gray-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-[#E2E7F0]">
        <div className="max-w-[1400px] mx-auto px-6 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/esign" className="text-gray-500 hover:text-[#001A5B] transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="flex items-center space-x-2">
              <div className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full"></div>
              <h1 className="text-xl font-semibold text-gray-900">Start an eSign</h1>
            </div>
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
            <div className="bg-white rounded-lg border border-[#E2E7F0] shadow-sm p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Select Document(s)</h2>
              
              {/* File Upload Area */}
              <div
                className="border-2 border-dashed border-[#E2E7F0] rounded-lg p-8 text-center hover:border-[#001A5B]/30 transition-colors"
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
                <Button variant="outline" size="sm" className="p-1 border-[#E2E7F0] hover:border-gray-300 hover:bg-[#001A5B]/5 transition-all">
                  <HardDrive className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="sm" className="p-1 border-[#E2E7F0] hover:border-gray-300 hover:bg-[#001A5B]/5 transition-all">
                  <BoxIcon className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="sm" className="p-1 border-[#E2E7F0] hover:border-gray-300 hover:bg-[#001A5B]/5 transition-all">
                  <Cloud className="h-5 w-5" />
                </Button>
              </div>

              {/* Document Template List */}
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Document Template Name</h3>
                {['Filename', 'Filename', 'Filename'].map((file, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-[#E2E7F0]">
                    <div className="flex items-center space-x-3">
                      <MoreVertical className="h-4 w-4 text-gray-400 cursor-move" />
                      <span className="text-sm text-gray-900">{file}</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-[#001A5B] hover:bg-[#001A5B]/5">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Participants Section */}
            <div className="bg-white rounded-lg border border-[#E2E7F0] shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-gray-900">Participants</h2>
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
                  <div key={participant.id} className="border border-[#E2E7F0] rounded-lg p-4 shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium capitalize text-gray-900">{participant.type}</h3>
                      {participant.type !== 'moderator' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeParticipant(participant.id)}
                          className="hover:text-red-600 hover:bg-red-50"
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
                        className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
                      />
                      <Input
                        placeholder="Email"
                        value={participant.email}
                        readOnly={participant.type === 'moderator'}
                        className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
                      />
                      <div className="flex space-x-2">
                        <Select defaultValue={participant.countryCode}>
                          <SelectTrigger className="w-24 border-[#E2E7F0] focus:ring-[#001A5B]/30">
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
                          className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {/* Notary Section */}
                <div className="border border-[#E2E7F0] rounded-lg p-4 shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-900">Notary</h3>
                    <Button variant="ghost" size="sm" className="hover:text-red-600 hover:bg-red-50">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Notary Title</label>
                      <Input
                        placeholder="Notary Title"
                        value={notaryDetails.title}
                        onChange={(e) => setNotaryDetails({ ...notaryDetails, title: e.target.value })}
                        className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Notary Jurisdiction</label>
                      <Select defaultValue={notaryDetails.jurisdiction}>
                        <SelectTrigger className="border-[#E2E7F0] focus:ring-[#001A5B]/30 mt-1">
                          <SelectValue placeholder="Select jurisdiction" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="New York">New York</SelectItem>
                          <SelectItem value="California">California</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Notary License Number</label>
                      <Input
                        placeholder="12737121212121212"
                        value={notaryDetails.licenseNumber}
                        onChange={(e) => setNotaryDetails({ ...notaryDetails, licenseNumber: e.target.value })}
                        className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Notary License Expiry Date</label>
                      <Input
                        type="date"
                        value={notaryDetails.expiryDate}
                        onChange={(e) => setNotaryDetails({ ...notaryDetails, expiryDate: e.target.value })}
                        className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Seal</label>
                    <Input
                      placeholder="Lorem ipsum dolor imit"
                      value={notaryDetails.seal}
                      onChange={(e) => setNotaryDetails({ ...notaryDetails, seal: e.target.value })}
                      className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent mt-1"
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
                    className="text-[#001A5B] border-[#001A5B] hover:bg-[#001A5B] hover:text-white transition-colors"
                  >
                    Add Another Signer
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => addParticipant('borrower')}
                    className="border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all"
                  >
                    Add Borrower
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => addParticipant('cc')}
                    className="border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all"
                  >
                    Add CC
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-[#E2E7F0] shadow-sm p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Sign Via</h2>
              <div className="flex space-x-4 mb-6">
                <Button variant="outline" className="flex-1 border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all">Email</Button>
                <Button variant="outline" className="flex-1 border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all">Video Call</Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Meeting Title</label>
                  <Input 
                    placeholder="eMortgage Closing" 
                    className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">When</label>
                  <Input 
                    type="date" 
                    className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Time</label>
                    <Input 
                      type="time" 
                      placeholder="From" 
                      className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">&nbsp;</label>
                    <Input 
                      type="time" 
                      placeholder="To" 
                      className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent mt-1"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Meeting Purpose (Optional)</label>
                  <Input 
                    placeholder="e.g. eMortgage closing" 
                    className="border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Meeting Moderator</label>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-sm text-gray-900">Chaya Poltrik (Me)</span>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="hover:text-[#001A5B] hover:bg-[#001A5B]/5"
                    >
                      Change
                    </Button>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">Send a Notification</span>
                    <Switch defaultChecked />
                  </div>

                  <div className="space-y-3 pl-1">
                    <div>
                      <label className="text-xs text-gray-600 font-medium block mb-2">
                        Remind participants
                      </label>
                      <div className="flex items-center gap-2">
                        <Input 
                          className="w-20 text-center font-medium border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent" 
                          defaultValue="30" 
                        />
                        <Select defaultValue="minutes">
                          <SelectTrigger className="w-[110px] border-[#E2E7F0] focus:ring-[#001A5B]/30">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="minutes">Minutes</SelectItem>
                            <SelectItem value="hours">Hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <p className="text-xs text-gray-500 mt-1.5">before meeting starts</p>
                    </div>

                    <div>
                      <label className="text-xs text-gray-600 font-medium block mb-2">Send Via</label>
                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1 text-xs border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all">Email</Button>
                        <Button variant="outline" className="flex-1 text-xs border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all">Phone</Button>
                        <Button variant="outline" className="flex-1 text-xs border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all">Both</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end space-x-4 mt-8">
          <Button 
            variant="outline"
            className="border-[#E2E7F0] hover:border-gray-300 hover:shadow-sm transition-all"
          >
            Cancel
          </Button>
          <Button className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] hover:shadow-md transition-shadow">
            Next
          </Button>
        </div>
      </div>
    </div>
  )
} 