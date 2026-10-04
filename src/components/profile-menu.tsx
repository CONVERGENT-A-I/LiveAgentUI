'use client'

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Settings, ChevronDown, X, Edit2, LogOut } from 'lucide-react'
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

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
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
  const [isStatusOpen, setIsStatusOpen] = useState(false)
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
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node
      
      // Check if click is outside menu
      if (menuRef.current && !menuRef.current.contains(target)) {
        // Check if the click is on a Select dropdown (radix-ui portals to body)
        const isSelectDropdown = (target as Element).closest('[role="listbox"]') || 
                                 (target as Element).closest('[data-radix-popper-content-wrapper]')
        
        // Only close if not clicking on Select dropdown
        if (!isSelectDropdown) {
          setIsOpen(false)
          setIsStatusOpen(false)
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const currentStatusColor = statusOptions.find(s => s.value === currentStatus)?.color || 'bg-gray-400'

  const handleLogout = () => {
    // Clear any session data if needed
    // localStorage.clear()
    // sessionStorage.clear()
    
    // Redirect to login page
    router.push('/auth/login')
  }

  return (
    <div ref={menuRef} className="relative border-t border-white/10">
      <Button
        variant="ghost"
        className="w-full h-[72px] px-4 hover:bg-white/5 flex items-center space-x-3"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="relative flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#001A5B] rounded-full"></div>
        </div>
        <div className="flex-1 min-w-0 text-left">
          <div className="font-medium text-white truncate">{name}</div>
          <div className="flex items-center text-sm text-white/70">
            <span className={`w-2 h-2 ${currentStatusColor} rounded-full mr-2 flex-shrink-0`} />
            <span className="truncate">{currentStatus}</span>
          </div>
        </div>
      </Button>

      {isOpen && (
        <Card className="absolute bottom-full left-0 w-[320px] mb-2 shadow-xl border border-gray-200 z-[9999] overflow-hidden">
          {/* Profile Header with Gradient Background */}
          <div className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] p-4 pb-6">
            <div className="flex items-start space-x-3">
              <div className="relative flex-shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
                  alt="Profile"
                  className="w-14 h-14 rounded-full object-cover border-2 border-white/20"
                />
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-[#001A5B] rounded-full"></div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white truncate">{name}</h3>
                <p className="text-sm text-white/80 truncate">{role}</p>
                <div className="flex items-center mt-1.5 text-xs text-white/70">
                  <span className="truncate">{department}</span>
                  <span className="mx-1.5">•</span>
                  <span className="truncate">{branch}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Content */}
          <div className="p-4 space-y-3">
            {/* My Status */}
            <div className="relative">
              <Label className="text-xs font-medium text-gray-600 mb-2 block">MY STATUS</Label>
              <Button
                variant="outline"
                className="w-full justify-between h-10 border-[#E2E7F0] hover:border-[#001A5B]/30 hover:bg-[#001A5B]/5 transition-all"
                onClick={() => setIsStatusOpen(!isStatusOpen)}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 ${currentStatusColor} rounded-full`} />
                  <span className="text-sm font-medium">{currentStatus}</span>
                </div>
                <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isStatusOpen ? 'rotate-180' : ''}`} />
              </Button>

              {isStatusOpen && (
                <Card className="absolute top-full left-0 right-0 mt-1 p-1 shadow-xl border border-gray-200 z-[10000]">
                  <div className="space-y-0.5">
                    {statusOptions.map((option) => (
                      <Button
                        key={option.value}
                        variant="ghost"
                        className="w-full justify-start h-9 hover:bg-[#001A5B]/5 transition-colors"
                        onClick={() => {
                          setCurrentStatus(option.value as typeof initialStatus)
                          setIsStatusOpen(false)
                        }}
                      >
                        <span className={`w-2.5 h-2.5 ${option.color} rounded-full mr-2.5`} />
                        <span className="text-sm">{option.value}</span>
                      </Button>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            {/* Follow Me At */}
            <div className="relative">
              <Label className="text-xs font-medium text-gray-600 mb-2 block">FOLLOW ME AT</Label>
              <Select value={selectedFollowMe} onValueChange={setSelectedFollowMe}>
                <SelectTrigger className="w-full h-10 border-[#E2E7F0] hover:border-[#001A5B]/30 transition-all">
                  <SelectValue className="text-sm" />
                </SelectTrigger>
                <SelectContent>
                  {followMeOptions.map((option) => (
                    <SelectItem key={option} value={option} className="text-sm">
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 my-3"></div>

            {/* Action Buttons */}
            <div className="space-y-1">
              <Button
                variant="ghost"
                className="w-full justify-start h-10 text-sm text-gray-700 hover:text-[#001A5B] hover:bg-[#001A5B]/5 transition-all"
                onClick={() => {
                  setIsEditProfileOpen(true)
                  setIsOpen(false)
                }}
              >
                <Edit2 className="h-4 w-4 mr-2.5" />
                <span className="font-medium">Edit Profile</span>
              </Button>

              <Button
                variant="ghost"
                className="w-full justify-start h-10 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 transition-all"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4 mr-2.5" />
                <span className="font-medium">Log out</span>
              </Button>
            </div>

            {/* Footer Links */}
            <div className="pt-3 border-t border-gray-200">
              <div className="flex items-center justify-center gap-3 text-xs text-gray-500">
                <button className="hover:text-[#001A5B] transition-colors">Terms of service</button>
                <span>•</span>
                <button className="hover:text-[#001A5B] transition-colors">Privacy policy</button>
              </div>
            </div>
          </div>
        </Card>
      )}

      {isEditProfileOpen && isMounted && createPortal(
        <Dialog open={isEditProfileOpen} onOpenChange={setIsEditProfileOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto border border-[#E2E7F0] shadow-lg">
            <DialogHeader className="border-b border-gray-100 pb-4">
              <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
                Edit Profile
              </DialogTitle>
            </DialogHeader>

            <form className="space-y-6">
              {/* Profile Header */}
              <div className="flex items-center space-x-4 p-4 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces"
                    alt="Profile"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#001A5B]">{name}</h3>
                  <div className="flex items-center text-sm">
                    <span className="text-blue-500">{department}</span>
                    <span className="mx-2">•</span>
                    <span className="text-gray-500">{branch}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button 
                    type="button"
                    variant="outline" 
                    size="sm"
                    className="border-[#E2E7F0] hover:border-gray-300"
                  >
                    Change Photo
                  </Button>
                  <Button 
                    type="button"
                    variant="ghost" 
                    size="sm"
                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                  >
                    Remove
                  </Button>
                </div>
              </div>

              {/* Personal Info Section */}
              <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
                <h3 className="font-semibold text-[#001A5B] flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Personal Info
                </h3>

                <div>
                  <Label htmlFor="fullName">Full name *</Label>
                  <Input
                    id="fullName"
                    value={profileData.fullName}
                    onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                    className="mt-1 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Contact Info Section */}
              <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
                <h3 className="font-semibold text-[#001A5B] flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  Contact Info
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="officePhone">Office Phone *</Label>
                    <div className="flex gap-2 mt-1">
                      <Select 
                        value={officeCountry.country} 
                        onValueChange={(value) => {
                          const country = countryOptions.find(c => c.country === value)
                          if (country) setOfficeCountry(country)
                        }}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue>
                            {officeCountry.country} {officeCountry.code}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="max-h-[200px]">
                          {countryOptions.map((option) => (
                            <SelectItem key={option.country} value={option.country}>
                              {option.country} {option.code}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        id="officePhone"
                        value={profileData.officePhone}
                        onChange={(e) => setProfileData({ ...profileData, officePhone: e.target.value })}
                        className="flex-1 border-[#E2E7F0]"
                        placeholder="XXX XXX XXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="extension">Extension (Optional)</Label>
                    <Input
                      id="extension"
                      value={profileData.extension}
                      onChange={(e) => setProfileData({ ...profileData, extension: e.target.value })}
                      className="mt-1 border-[#E2E7F0]"
                      placeholder="Enter extension"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="personalPhone">Personal Phone *</Label>
                    <div className="flex gap-2 mt-1">
                      <Select 
                        value={personalCountry.country} 
                        onValueChange={(value) => {
                          const country = countryOptions.find(c => c.country === value)
                          if (country) setPersonalCountry(country)
                        }}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue>
                            {personalCountry.country} {personalCountry.code}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="max-h-[200px]">
                          {countryOptions.map((option) => (
                            <SelectItem key={option.country} value={option.country}>
                              {option.country} {option.code}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        id="personalPhone"
                        value={profileData.personalPhone}
                        onChange={(e) => setProfileData({ ...profileData, personalPhone: e.target.value })}
                        className="flex-1 border-[#E2E7F0]"
                        placeholder="XXX XXX XXXX"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="workEmail">Work Email *</Label>
                    <Input
                      id="workEmail"
                      type="email"
                      value={profileData.workEmail}
                      onChange={(e) => setProfileData({ ...profileData, workEmail: e.target.value })}
                      className="mt-1 border-[#E2E7F0]"
                      placeholder="user@company.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="personalEmail">Personal Email *</Label>
                    <Input
                      id="personalEmail"
                      type="email"
                      value={profileData.personalEmail}
                      onChange={(e) => setProfileData({ ...profileData, personalEmail: e.target.value })}
                      className="mt-1 border-[#E2E7F0]"
                      placeholder="user@abc.com"
                    />
                  </div>
                </div>
              </div>

              {/* SIP Address Section */}
              <div className="space-y-4 p-5 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
                <h3 className="font-semibold text-[#001A5B] flex items-center">
                  <span className="w-1 h-5 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-2"></span>
                  SIP Address
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="sipAddress">SIP Address *</Label>
                    <Input
                      id="sipAddress"
                      value={profileData.sipAddress}
                      onChange={(e) => setProfileData({ ...profileData, sipAddress: e.target.value })}
                      className="mt-1 border-[#E2E7F0]"
                      placeholder="Enter address"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sipPassword">SIP Password *</Label>
                    <Input
                      id="sipPassword"
                      type="password"
                      value={profileData.sipPassword}
                      onChange={(e) => setProfileData({ ...profileData, sipPassword: e.target.value })}
                      className="mt-1 border-[#E2E7F0]"
                      placeholder="Enter password"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditProfileOpen(false)}
                  className="border-2 border-[#E2E7F0] hover:border-gray-300 hover:bg-gray-50 transition-all"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    // Save changes
                    setIsEditProfileOpen(false)
                  }}
                  className="bg-gradient-to-br from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
                >
                  Save Changes
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>,
        document.body
      )}
    </div>
  )
} 