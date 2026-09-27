'use client'

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Settings, ChevronDown, X, Edit2, LogOut } from 'lucide-react'
import { useEffect, useRef, useState } from "react"

interface ProfileMenuProps {
  name: string
  role: string
  department: string
  branch: string
  status: 'Available' | 'Away' | 'Busy' | 'Do Not Disturb' | 'Offline'
  Url: string
  phoneNumber: string
  employeeId: string
}

const statusOptions = [
  { value: 'Available', color: 'bg-green-500' },
  { value: 'Busy', color: 'bg-red-500' },
  { value: 'Away', color: 'bg-yellow-500' },
  { value: 'Do Not Disturb', color: 'bg-orange-500' },
  { value: 'Offline', color: 'bg-gray-400' }
]

const followMeOptions = [
  'https://convergentai.com/123',
  'MN09121332423',
  '+1-123-1231234'
]

const profileImage = (size: number = 48) => (
  <div className="relative">
    <img
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
      alt="Profile"
      className={`rounded-full w-${size/4} h-${size/4} object-cover`}
      width={size}
      height={size}
    />
    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
  </div>
)

const countryOptions = [
  { code: '+1', country: 'US', name: 'United States' },
  { code: '+1', country: 'CA', name: 'Canada' },
  { code: '+44', country: 'GB', name: 'United Kingdom' },
  { code: '+61', country: 'AU', name: 'Australia' },
  { code: '+49', country: 'DE', name: 'Germany' },
  { code: '+33', country: 'FR', name: 'France' },
  { code: '+92', country: 'PK', name: 'Pakistan' },
  { code: '+86', country: 'CN', name: 'China' },
  { code: '+81', country: 'JP', name: 'Japan' },
]

export function ProfileMenu({
  name,
  role,
  department,
  branch,
  status: initialStatus,
  Url: Url,
  phoneNumber,
  employeeId
}: ProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
  const [isStatusOpen, setIsStatusOpen] = useState(false)
  const [isFollowMeOpen, setIsFollowMeOpen] = useState(false)
  const [isOfficeCountryOpen, setIsOfficeCountryOpen] = useState(false)
  const [isPersonalCountryOpen, setIsPersonalCountryOpen] = useState(false)
  const [currentStatus, setCurrentStatus] = useState(initialStatus)
  const [selectedFollowMe, setSelectedFollowMe] = useState(followMeOptions[0])
  const [officeCountry, setOfficeCountry] = useState(countryOptions[0])
  const [personalCountry, setPersonalCountry] = useState(countryOptions[0])
  const [profileData, setProfileData] = useState({
    fullName: name,
    officePhone: '(312) 213 - 2131',
    extension: '103',
    personalPhone: '(110) 019 - 7123',
    workEmail: 'amy@companyname.com',
    personalEmail: 'amy112@gmail.com',
    sipAddress: '1392.19218.1281',
    sipPassword: 'X1HBN@US819'
  })
  const menuRef = useRef<HTMLDivElement>(null)
  const officeCountryRef = useRef<HTMLDivElement>(null)
  const personalCountryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setIsStatusOpen(false)
        setIsFollowMeOpen(false)
      }
      if (officeCountryRef.current && !officeCountryRef.current.contains(event.target as Node)) {
        setIsOfficeCountryOpen(false)
      }
      if (personalCountryRef.current && !personalCountryRef.current.contains(event.target as Node)) {
        setIsPersonalCountryOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const currentStatusColor = statusOptions.find(s => s.value === currentStatus)?.color || 'bg-gray-400'

  return (
    <div ref={menuRef} className="relative border-t">
      <Button
        variant="ghost"
        className="w-full h-[72px] px-4 hover:bg-gray-50 flex items-center space-x-3"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="relative flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
        </div>
        <div className="flex-1 min-w-0 text-left">
          <div className="font-medium text-[#2B4465] truncate">{name}</div>
          <div className="flex items-center text-sm text-gray-500">
            <span className={`w-2 h-2 ${currentStatusColor} rounded-full mr-2 flex-shrink-0`} />
            <span className="truncate">{currentStatus}</span>
          </div>
        </div>
      </Button>

      {isOpen && (
        <Card className="absolute bottom-full left-0 w-[300px] mb-2 p-4 shadow-lg z-[100]">
          <div className="flex items-start space-x-3 mb-4">
            {profileImage(64)}
            <div>
              <h3 className="font-medium">{name}</h3>
              <p className="text-sm text-gray-500">{role}</p>
              <div className="flex items-center mt-1 text-sm">
                <span className="text-blue-500">{department}</span>
                <span className="mx-2">•</span>
                <span className="text-gray-500">{branch}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <label className="text-sm text-gray-500 block mb-1">My Status</label>
              <Button
                variant="outline"
                className="w-full justify-between"
                onClick={() => setIsStatusOpen(!isStatusOpen)}
              >
                <div className="flex items-center">
                  <span className={`w-2 h-2 ${currentStatusColor} rounded-full mr-2`} />
                  <span>{currentStatus}</span>
                </div>
                <ChevronDown className="h-4 w-4" />
              </Button>

              {isStatusOpen && (
                <Card className="absolute top-full left-0 right-0 mt-1 p-1 shadow-lg z-[100]">
                  <div className="space-y-1">
                    {statusOptions.map((option) => (
                      <Button
                        key={option.value}
                        variant="ghost"
                        className="w-full justify-start"
                        onClick={() => {
                          setCurrentStatus(option.value as typeof initialStatus)
                          setIsStatusOpen(false)
                        }}
                      >
                        <span className={`w-2 h-2 ${option.color} rounded-full mr-2`} />
                        <span>{option.value}</span>
                      </Button>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            <div className="relative">
              <label className="text-sm text-gray-500 block mb-1">Follow Me At</label>
              <div className="relative">
                <input
                  type="text"
                  value={selectedFollowMe}
                  readOnly
                  className="w-full pr-8 pl-3 py-2 border rounded-md text-sm bg-gray-50"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1/2 -translate-y-1/2"
                  onClick={() => setIsFollowMeOpen(!isFollowMeOpen)}
                >
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>

              {isFollowMeOpen && (
                <Card className="absolute top-full left-0 right-0 mt-1 p-1 shadow-lg z-[100]">
                  <div className="space-y-1">
                    {followMeOptions.map((option) => (
                      <Button
                        key={option}
                        variant="ghost"
                        className="w-full justify-start text-sm"
                        onClick={() => {
                          setSelectedFollowMe(option)
                          setIsFollowMeOpen(false)
                        }}
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            <div className="space-y-2">
              <Button
                variant="ghost"
                className="w-full justify-between text-sm text-gray-500 hover:text-gray-900"
                onClick={() => {
                  setIsEditProfileOpen(true)
                  setIsOpen(false)
                }}
              >
                <div className="flex items-center">
                  <Edit2 className="h-4 w-4 mr-2" />
                  <span>Edit Profile</span>
                </div>
                <ChevronDown className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                className="w-full justify-between text-sm text-red-500 hover:text-red-600 hover:bg-red-50"
              >
                <div className="flex items-center">
                  <LogOut className="h-4 w-4 mr-2" />
                  <span>Log out</span>
                </div>
              </Button>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>Terms of service</span>
              <span>•</span>
              <span>Privacy policy</span>
            </div>
          </div>
        </Card>
      )}

      {isEditProfileOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[200] flex items-center justify-center">
          <div className="bg-white rounded-lg w-[800px] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
                    alt="Profile"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{name}</h2>
                  <div className="flex items-center text-sm">
                    <span className="text-blue-500">{department}</span>
                    <span className="mx-2">•</span>
                    <span className="text-gray-500">{branch}</span>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsEditProfileOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium">Profile Photo</h3>
                  <Button variant="outline">Change Photo</Button>
                </div>
                <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                  Remove Photo
                </Button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full name</label>
                  <input
                    type="text"
                    value={profileData.fullName}
                    onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Contact Info</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Office Phone <span className="text-red-500">*</span>
                      </label>
                      <div className="flex space-x-2">
                        <div className="relative" ref={officeCountryRef}>
                          <button
                            type="button"
                            onClick={() => setIsOfficeCountryOpen(!isOfficeCountryOpen)}
                            className="px-3 py-2 border rounded-md w-32 flex items-center justify-between bg-white hover:bg-gray-50 text-sm"
                          >
                            <span className="font-medium">{officeCountry.country} {officeCountry.code}</span>
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                          </button>
                          {isOfficeCountryOpen && (
                            <div className="absolute top-full left-0 mt-1 w-48 bg-white border rounded-md shadow-lg z-10 max-h-60 overflow-y-auto">
                              {countryOptions.map((option) => (
                                <button
                                  key={option.country}
                                  type="button"
                                  onClick={() => {
                                    setOfficeCountry(option)
                                    setIsOfficeCountryOpen(false)
                                  }}
                                  className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center justify-between text-sm"
                                >
                                  <span className="font-medium">{option.country}</span>
                                  <span className="text-gray-600">{option.code}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                        <input
                          type="text"
                          value={profileData.officePhone}
                          onChange={(e) => setProfileData({ ...profileData, officePhone: e.target.value })}
                          className="flex-1 px-3 py-2 border rounded-md"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Extension (Optional) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={profileData.extension}
                        onChange={(e) => setProfileData({ ...profileData, extension: e.target.value })}
                        className="w-full px-3 py-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Personal Phone <span className="text-red-500">*</span>
                      </label>
                      <div className="flex space-x-2">
                        <div className="relative" ref={personalCountryRef}>
                          <button
                            type="button"
                            onClick={() => setIsPersonalCountryOpen(!isPersonalCountryOpen)}
                            className="px-3 py-2 border rounded-md w-32 flex items-center justify-between bg-white hover:bg-gray-50 text-sm"
                          >
                            <span className="font-medium">{personalCountry.country} {personalCountry.code}</span>
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                          </button>
                          {isPersonalCountryOpen && (
                            <div className="absolute top-full left-0 mt-1 w-48 bg-white border rounded-md shadow-lg z-10 max-h-60 overflow-y-auto">
                              {countryOptions.map((option) => (
                                <button
                                  key={option.country}
                                  type="button"
                                  onClick={() => {
                                    setPersonalCountry(option)
                                    setIsPersonalCountryOpen(false)
                                  }}
                                  className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center justify-between text-sm"
                                >
                                  <span className="font-medium">{option.country}</span>
                                  <span className="text-gray-600">{option.code}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                        <input
                          type="text"
                          value={profileData.personalPhone}
                          onChange={(e) => setProfileData({ ...profileData, personalPhone: e.target.value })}
                          className="flex-1 px-3 py-2 border rounded-md"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={profileData.workEmail}
                      onChange={(e) => setProfileData({ ...profileData, workEmail: e.target.value })}
                      className="w-full px-3 py-2 border rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Personal Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={profileData.personalEmail}
                      onChange={(e) => setProfileData({ ...profileData, personalEmail: e.target.value })}
                      className="w-full px-3 py-2 border rounded-md"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">SIP Address</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        SIP Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={profileData.sipAddress}
                        onChange={(e) => setProfileData({ ...profileData, sipAddress: e.target.value })}
                        className="w-full px-3 py-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        SIP Password <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="password"
                        value={profileData.sipPassword}
                        onChange={(e) => setProfileData({ ...profileData, sipPassword: e.target.value })}
                        className="w-full px-3 py-2 border rounded-md"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 p-6 border-t bg-gray-50">
              <Button
                variant="outline"
                onClick={() => setIsEditProfileOpen(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  // Save changes
                  setIsEditProfileOpen(false)
                }}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 