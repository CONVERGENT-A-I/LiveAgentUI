'use client'

import { use, useState } from 'react'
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

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default function ESignDetailPage({ params }: PageProps) {
  const { id } = use(params)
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
            <h1 className="text-xl font-semibold">eSign Details</h1>
            <div className="text-sm text-gray-500 flex items-center space-x-2">
              <span>eSign</span>
              <ArrowLeft className="h-4 w-4 rotate-180" />
              <span>Document {id}</span>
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
              <h2 className="text-lg font-medium mb-4">Document Details</h2>
              
              {/* Document Preview Area */}
              <div className="border-2 rounded-lg p-8">
                <div className="aspect-[8.5/11] bg-gray-100 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Document Preview</p>
                </div>
              </div>

              {/* Document Info */}
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Document Information</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Document ID</label>
                      <Input value={id} readOnly />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Status</label>
                      <Input value="Awaiting Signature" readOnly />
                    </div>
                  </div>
                </div>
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
          <Button variant="outline">Cancel</Button>
          <Button>Save Changes</Button>
        </div>
      </div>
    </div>
  )
} 