'use client'

import { useState } from 'react'
import { Phone, MessageSquare, Video, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'

interface Provider {
  id: string
  type: 'borrower' | 'lender' | 'settlement' | 'notary' | 'other'
  role?: string
  name: string
  email: string
  phone: string
  extension?: string
  company?: string
  countryCode?: string
  notaryInfo?: {
    title: string
    jurisdiction: string
    licenseNumber: string
    expirationDate: string
    seal: string
    setAsWitness: boolean
  }
}

const exampleData = {
  borrowers: [
    {
      id: '1',
      type: 'borrower' as const,
      name: 'Linda Khoury',
      email: 'linda223@gmail.com',
      phone: '123123234',
      countryCode: 'US +1'
    },
    {
      id: '2',
      type: 'borrower' as const,
      name: 'Nick Biderevich',
      email: 'nick523@gmail.com',
      phone: '123123234',
      countryCode: 'US +1'
    }
  ],
  lenders: [
    {
      id: '3',
      type: 'lender' as const,
      role: 'Lender',
      name: 'Mike Males',
      email: 'mike@gmail.com',
      phone: '123123234',
      countryCode: 'US +1'
    },
    {
      id: '4',
      type: 'lender' as const,
      role: 'Lender Underwriter',
      name: 'Chris Wills',
      email: 'chris@gmail.com',
      phone: '123123234',
      countryCode: 'US +1',
      extension: '29'
    }
  ],
  settlement: [
    {
      id: '5',
      type: 'settlement' as const,
      role: 'Title Company',
      company: 'ABC Company',
      name: 'John Pike',
      email: 'mike@gmail.com',
      phone: '123123234',
      countryCode: 'US +1'
    }
  ],
  notary: [
    {
      id: '6',
      type: 'notary' as const,
      name: 'Andrew Leos',
      email: 'andrew@gmail.com',
      phone: '123123234',
      countryCode: 'US +1',
      notaryInfo: {
        title: 'Notary Title',
        jurisdiction: 'New York',
        licenseNumber: '12737212712712',
        expirationDate: '2/12/2022',
        seal: 'Lorem ipsum dolor imit',
        setAsWitness: false
      }
    }
  ],
  other: [
    {
      id: '7',
      type: 'other' as const,
      role: 'Realtor',
      name: 'Anthony K',
      email: 'anthony@gmail.com',
      phone: '123123234',
      countryCode: 'US +1'
    },
    {
      id: '8',
      type: 'other' as const,
      role: 'Seller',
      name: 'Peter Biderevich',
      email: 'peter@gmail.com',
      phone: '123123234',
      countryCode: 'US +1'
    },
    {
      id: '9',
      type: 'other' as const,
      role: 'Witness 1',
      name: 'Jeffery Nick',
      email: 'jeff@gmail.com',
      phone: '123123234',
      countryCode: 'US +1'
    }
  ]
}

export function ProvidersTab() {
  const [providers, setProviders] = useState(exampleData)
  const [draggedProvider, setDraggedProvider] = useState<Provider | null>(null)

  const handleDragStart = (provider: Provider) => {
    setDraggedProvider(provider)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (targetId: string) => {
    if (!draggedProvider) return

    const updatedProviders = { ...providers }
    // Implementiere die Logik zum Neuordnen der Provider
  }

  const handleProviderChange = (id: string, field: string, value: string) => {
    const updatedProviders = { ...providers }
    // Implementiere die Logik zum Aktualisieren der Provider-Daten
  }

  const addProvider = (type: keyof typeof providers) => {
    const newProvider: Provider = {
      id: Math.random().toString(),
      type: type as Provider['type'],
      name: '',
      email: '',
      phone: '',
      countryCode: 'US +1'
    }
    
    setProviders({
      ...providers,
      [type]: [...providers[type], newProvider]
    })
  }

  const removeProvider = (type: keyof typeof providers, id: string) => {
    setProviders({
      ...providers,
      [type]: providers[type].filter(p => p.id !== id)
    })
  }

  return (
    <div className="space-y-8 p-2 sm:p-4 md:p-6 bg-gray-100 max-w-[1200px] mx-auto">
      {/* Borrowers Section */}
      <div>
        <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-4 text-gray-700">Borrower(s)</h3>
        <div className="space-y-4">
          {providers.borrowers.map((borrower) => (
            <div 
              key={borrower.id} 
              className="bg-white shadow-md rounded-lg p-2 sm:p-3 md:p-4 hover:shadow-lg transition-shadow duration-300"
              draggable
              onDragStart={() => handleDragStart(borrower)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(borrower.id)}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                <div>
                  <div className="text-xs sm:text-sm text-gray-600">Name</div>
                  <Input 
                    value={borrower.name}
                    onChange={(e) => handleProviderChange(borrower.id, 'name', e.target.value)}
                    className="mt-1 border-gray-300"
                  />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-gray-600">Email</div>
                  <Input 
                    value={borrower.email}
                    onChange={(e) => handleProviderChange(borrower.id, 'email', e.target.value)}
                    className="mt-1 border-gray-300"
                  />
                </div>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                  <div className="w-full sm:w-24 lg:w-32">
                    <div className="text-xs sm:text-sm text-gray-600">Country</div>
                    <Select 
                      value={borrower.countryCode}
                      onValueChange={(value) => handleProviderChange(borrower.id, 'countryCode', value)}
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="US +1">US +1</SelectItem>
                        <SelectItem value="UK +44">UK +44</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs sm:text-sm text-gray-600">Phone</div>
                    <Input 
                      value={borrower.phone}
                      onChange={(e) => handleProviderChange(borrower.id, 'phone', e.target.value)}
                      className="mt-1 border-gray-300"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap justify-end mt-3 md:mt-2 gap-1 sm:gap-2">
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-gray-200">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-gray-200">
                  <MessageSquare className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-gray-200">
                  <Video className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-8 h-8 p-0 hover:bg-red-100"
                  onClick={() => removeProvider('borrowers', borrower.id)}
                >
                  <X className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))}
          <Button 
            variant="outline" 
            className="text-sm text-blue-600 border-blue-600 w-full sm:w-auto"
            onClick={() => addProvider('borrowers')}
          >
            + Add Another Borrower
          </Button>
        </div>
      </div>

      {/* Lenders Section */}
      <div>
        <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-4 text-gray-700">Lenders</h3>
        <div className="space-y-4">
          {providers.lenders.map((lender) => (
            <div 
              key={lender.id} 
              className="bg-white shadow-md rounded-lg p-3 md:p-4 hover:shadow-lg transition-shadow duration-300"
              draggable
              onDragStart={() => handleDragStart(lender)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(lender.id)}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                <div>
                  <div className="text-xs sm:text-sm text-gray-600">{lender.role}</div>
                  <Input 
                    value={lender.name}
                    onChange={(e) => handleProviderChange(lender.id, 'name', e.target.value)}
                    className="mt-1 border-gray-300"
                  />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-gray-600">Email</div>
                  <Input 
                    value={lender.email}
                    onChange={(e) => handleProviderChange(lender.id, 'email', e.target.value)}
                    className="mt-1 border-gray-300"
                  />
                </div>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                  <div className="w-full sm:w-24 lg:w-32">
                    <div className="text-xs sm:text-sm text-gray-600">Country</div>
                    <Select 
                      value={lender.countryCode}
                      onValueChange={(value) => handleProviderChange(lender.id, 'countryCode', value)}
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="US +1">US +1</SelectItem>
                        <SelectItem value="UK +44">UK +44</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs sm:text-sm text-gray-600">Phone</div>
                    <div className="flex space-x-2">
                      <Input 
                        value={lender.phone}
                        onChange={(e) => handleProviderChange(lender.id, 'phone', e.target.value)}
                        className="mt-1 border-gray-300"
                      />
                      {lender.extension && (
                        <Input 
                          value={lender.extension}
                          onChange={(e) => handleProviderChange(lender.id, 'extension', e.target.value)}
                          className="mt-1 w-16 sm:w-20 border-gray-300"
                          placeholder="Ext."
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap justify-end mt-3 md:mt-2 gap-1 sm:gap-2">
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-gray-200">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-gray-200">
                  <MessageSquare className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-gray-200">
                  <Video className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-8 h-8 p-0 hover:bg-red-100"
                  onClick={() => removeProvider('lenders', lender.id)}
                >
                  <X className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))}
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <Button 
              variant="outline" 
              className="text-sm text-blue-600 border-blue-600 w-full sm:w-auto"
              onClick={() => addProvider('lenders')}
            >
              + Add Loan Officer
            </Button>
            <Button 
              variant="outline" 
              className="text-sm text-blue-600 border-blue-600 w-full sm:w-auto"
              onClick={() => addProvider('lenders')}
            >
              + Add Processor
            </Button>
          </div>
        </div>
      </div>

      {/* Settlement Providers Section */}
      <div>
        <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-4 text-gray-700">Settlement Providers</h3>
        <div className="space-y-4">
          {providers.settlement.map((provider) => (
            <div 
              key={provider.id} 
              className="bg-white shadow-md rounded-lg p-3 md:p-4 hover:shadow-lg transition-shadow duration-300"
              draggable
              onDragStart={() => handleDragStart(provider)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(provider.id)}
            >
              <div className="space-y-4">
                <div>
                  <div className="text-xs sm:text-sm text-gray-600">Title Company Name</div>
                  <Input 
                    value={provider.company}
                    onChange={(e) => handleProviderChange(provider.id, 'company', e.target.value)}
                    className="mt-1 border-gray-300 w-full"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600">Contact Person Name</div>
                    <Input 
                      value={provider.name}
                      onChange={(e) => handleProviderChange(provider.id, 'name', e.target.value)}
                      className="mt-1 border-gray-300"
                    />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600">Email</div>
                    <Input 
                      value={provider.email}
                      onChange={(e) => handleProviderChange(provider.id, 'email', e.target.value)}
                      className="mt-1 border-gray-300"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                    <div className="w-full sm:w-24 lg:w-32">
                      <div className="text-xs sm:text-sm text-gray-600">Country</div>
                      <Select 
                        value={provider.countryCode}
                        onValueChange={(value) => handleProviderChange(provider.id, 'countryCode', value)}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="US +1">US +1</SelectItem>
                          <SelectItem value="UK +44">UK +44</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs sm:text-sm text-gray-600">Phone</div>
                      <Input 
                        value={provider.phone}
                        onChange={(e) => handleProviderChange(provider.id, 'phone', e.target.value)}
                        className="mt-1 border-gray-300"
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* Action Buttons */}
            </div>
          ))}
          <div className="flex space-x-2">
            <Button variant="outline" className="text-sm text-blue-600 border-blue-600">
              + Add Attorney
            </Button>
            <Button variant="outline" className="text-sm text-blue-600 border-blue-600">
              + Add Signing Agent
            </Button>
          </div>
        </div>
      </div>

      {/* Notary Section */}
      <div>
        <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-4 text-gray-700">Notary</h3>
        <div className="space-y-4">
          {providers.notary.map((notary) => (
            <div 
              key={notary.id} 
              className="bg-white shadow-md rounded-lg p-3 md:p-4 hover:shadow-lg transition-shadow duration-300"
              draggable
              onDragStart={() => handleDragStart(notary)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(notary.id)}
            >
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600">Notary Title</div>
                    <Input 
                      value={notary.notaryInfo?.title}
                      onChange={(e) => handleProviderChange(notary.id, 'notaryInfo.title', e.target.value)}
                      className="mt-1 border-gray-300"
                    />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600">Notary Jurisdiction</div>
                    <Select 
                      value={notary.notaryInfo?.jurisdiction}
                      onValueChange={(value) => handleProviderChange(notary.id, 'notaryInfo.jurisdiction', value)}
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="New York">New York</SelectItem>
                        <SelectItem value="California">California</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600">Notary's License Number</div>
                    <Input 
                      value={notary.notaryInfo?.licenseNumber}
                      onChange={(e) => handleProviderChange(notary.id, 'notaryInfo.licenseNumber', e.target.value)}
                      className="mt-1 border-gray-300"
                    />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600">Notary's License Expiry Date</div>
                    <Input 
                      type="date"
                      value={notary.notaryInfo?.expirationDate}
                      onChange={(e) => handleProviderChange(notary.id, 'notaryInfo.expirationDate', e.target.value)}
                      className="mt-1 border-gray-300"
                    />
                  </div>
                </div>

                <div>
                  <div className="text-xs sm:text-sm text-gray-600">Seal</div>
                  <Input 
                    value={notary.notaryInfo?.seal}
                    onChange={(e) => handleProviderChange(notary.id, 'notaryInfo.seal', e.target.value)}
                    className="mt-1 border-gray-300"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    checked={notary.notaryInfo?.setAsWitness}
                    onCheckedChange={(checked) => 
                      handleProviderChange(notary.id, 'notaryInfo.setAsWitness', checked.toString())
                    }
                    className="focus:ring-indigo-500"
                  />
                  <span className="text-xs sm:text-sm text-gray-600">Set as witness</span>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600">Contact Person Name</div>
                    <Input 
                      value={notary.name}
                      onChange={(e) => handleProviderChange(notary.id, 'name', e.target.value)}
                      className="mt-1 border-gray-300"
                    />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm text-gray-600">Email</div>
                    <Input 
                      value={notary.email}
                      onChange={(e) => handleProviderChange(notary.id, 'email', e.target.value)}
                      className="mt-1 border-gray-300"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                    <div className="w-full sm:w-24 lg:w-32">
                      <div className="text-xs sm:text-sm text-gray-600">Country</div>
                      <Select 
                        value={notary.countryCode}
                        onValueChange={(value) => handleProviderChange(notary.id, 'countryCode', value)}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="US +1">US +1</SelectItem>
                          <SelectItem value="UK +44">UK +44</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs sm:text-sm text-gray-600">Phone</div>
                      <Input 
                        value={notary.phone}
                        onChange={(e) => handleProviderChange(notary.id, 'phone', e.target.value)}
                        className="mt-1 border-gray-300"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Other Participants Section */}
      <div>
        <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-4 text-gray-700">Other Participants</h3>
        <div className="space-y-4">
          {providers.other.map((participant) => (
            <div 
              key={participant.id} 
              className="bg-white shadow-md rounded-lg p-3 md:p-4 hover:shadow-lg transition-shadow duration-300"
              draggable
              onDragStart={() => handleDragStart(participant)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(participant.id)}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                <div>
                  <div className="text-xs sm:text-sm text-gray-600">{participant.role}</div>
                  <Input 
                    value={participant.name}
                    onChange={(e) => handleProviderChange(participant.id, 'name', e.target.value)}
                    className="mt-1 border-gray-300"
                  />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-gray-600">Email</div>
                  <Input 
                    value={participant.email}
                    onChange={(e) => handleProviderChange(participant.id, 'email', e.target.value)}
                    className="mt-1 border-gray-300"
                  />
                </div>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                  <div className="w-full sm:w-24 lg:w-32">
                    <div className="text-xs sm:text-sm text-gray-600">Country</div>
                    <Select 
                      value={participant.countryCode}
                      onValueChange={(value) => handleProviderChange(participant.id, 'countryCode', value)}
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="US +1">US +1</SelectItem>
                        <SelectItem value="UK +44">UK +44</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs sm:text-sm text-gray-600">Phone</div>
                    <Input 
                      value={participant.phone}
                      onChange={(e) => handleProviderChange(participant.id, 'phone', e.target.value)}
                      className="mt-1 border-gray-300"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap justify-end mt-3 md:mt-2 gap-1 sm:gap-2">
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-gray-200">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-gray-200">
                  <MessageSquare className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-gray-200">
                  <Video className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-8 h-8 p-0 hover:bg-red-100"
                  onClick={() => removeProvider('other', participant.id)}
                >
                  <X className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </div>
          ))}
          <Button 
            variant="outline" 
            className="text-sm text-blue-600 border-blue-600 w-full sm:w-auto"
            onClick={() => addProvider('other')}
          >
            + Add Another Witness
          </Button>
        </div>
      </div>
    </div>
  )
} 