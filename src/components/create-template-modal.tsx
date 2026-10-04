'use client'

import { useState } from 'react'
import { X, Upload, FileText, MoreHorizontal, GripVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FaGoogleDrive, FaDropbox, FaMicrosoft } from 'react-icons/fa'
import { SiEvernote } from 'react-icons/si'
import Image from 'next/image'

interface CreateTemplateModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface UploadedFile {
  id: string
  name: string
  size: number
  progress?: number
}

type Tab = 'details' | 'sharing'

export function CreateTemplateModal({ open, onOpenChange }: CreateTemplateModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('details')
  const [templateName, setTemplateName] = useState('')
  const [moderatorCount, setModeratorCount] = useState('1')
  const [signerCount, setSignerCount] = useState('2')
  const [borrowerCount, setBorrowerCount] = useState('2')
  const [notaryCount, setNotaryCount] = useState('1')
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return
    
    const newFiles: UploadedFile[] = Array.from(files).map(file => ({
      id: Math.random().toString(),
      name: file.name,
      size: file.size,
      progress: 100
    }))
    
    setUploadedFiles(prev => [...prev, ...newFiles])
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileUpload(e.dataTransfer.files)
  }

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({
      templateName,
      signers: { moderatorCount, signerCount, borrowerCount, notaryCount },
      files: uploadedFiles
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto border border-[#E2E7F0] shadow-lg">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#001A5B] flex items-center">
            <span className="w-1 h-6 bg-gradient-to-b from-[#001A5B] to-[#000d2e] rounded-full mr-3"></span>
            Add New Template
          </DialogTitle>
        </DialogHeader>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('details')}
            className={`px-4 py-3 text-sm font-semibold transition-all ${
              activeTab === 'details'
                ? 'text-[#001A5B] border-b-2 border-[#001A5B]'
                : 'text-gray-500 hover:text-[#001A5B]'
            }`}
          >
            Template Details
          </button>
          <button
            onClick={() => setActiveTab('sharing')}
            className={`px-4 py-3 text-sm font-semibold transition-all ${
              activeTab === 'sharing'
                ? 'text-[#001A5B] border-b-2 border-[#001A5B]'
                : 'text-gray-500 hover:text-[#001A5B]'
            }`}
          >
            Sharing
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {activeTab === 'details' && (
            <>
              {/* Template Name */}
              <div>
                <Label htmlFor="templateName" className="text-sm font-medium text-gray-700">
                  Template Name
                </Label>
                <Input
                  id="templateName"
                  placeholder="Enter template name"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  className="mt-2 border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
                  required
                />
              </div>

              {/* Required Signers */}
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-3 block">
                  Required Signers
                </Label>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <Label htmlFor="moderator" className="text-xs text-gray-500">
                      Moderator
                    </Label>
                    <Select value={moderatorCount} onValueChange={setModeratorCount}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map(num => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="signer" className="text-xs text-gray-500">
                      Signer(s)
                    </Label>
                    <Select value={signerCount} onValueChange={setSignerCount}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map(num => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="borrower" className="text-xs text-gray-500">
                      Borrower(s)
                    </Label>
                    <Select value={borrowerCount} onValueChange={setBorrowerCount}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map(num => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="notary" className="text-xs text-gray-500">
                      Notary
                    </Label>
                    <Select value={notaryCount} onValueChange={setNotaryCount}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map(num => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Add Documents */}
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-3 block">
                  Add Documents
                </Label>
                
                {/* Upload Area */}
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                    isDragging ? 'border-[#001A5B] bg-[#001A5B]/5' : 'border-gray-300 hover:border-[#001A5B]/50'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <Upload className="h-10 w-10 text-[#001A5B]/60 mx-auto mb-3" />
                  <p className="text-sm text-gray-700 font-medium mb-1">
                    Click to upload file or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">
                    Formats accepted: .pdf, .doc, .docx
                  </p>
                  
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => handleFileUpload(e.target.files)}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Button
                      type="button"
                      variant="link"
                      className="mt-3 text-[#001A5B] font-semibold"
                      onClick={() => document.getElementById('file-upload')?.click()}
                    >
                      Browse files
                    </Button>
                  </label>

                  {/* Cloud Upload Options */}
                  <div className="flex items-center justify-center gap-3 mt-4">
                    <span className="text-xs text-gray-500 font-medium">Or upload from:</span>
                    <button type="button" className="p-2 hover:bg-[#001A5B]/5 rounded-lg transition-colors">
                      <FaGoogleDrive className="h-5 w-5 text-[#4285F4]" />
                    </button>
                    <button type="button" className="p-2 hover:bg-[#001A5B]/5 rounded-lg transition-colors">
                      <FaDropbox className="h-5 w-5 text-[#0061FF]" />
                    </button>
                    <button type="button" className="p-2 hover:bg-[#001A5B]/5 rounded-lg transition-colors">
                      <FaMicrosoft className="h-5 w-5 text-[#00A4EF]" />
                    </button>
                    <button type="button" className="p-2 hover:bg-[#001A5B]/5 rounded-lg transition-colors">
                      <SiEvernote className="h-5 w-5 text-[#00A82D]" />
                    </button>
                  </div>
                </div>

                {/* Uploaded Files List */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {uploadedFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center gap-3 p-3 bg-[#001A5B]/5 border border-[#E2E7F0] rounded-lg hover:border-gray-300 transition-all"
                      >
                        <GripVertical className="h-4 w-4 text-gray-400 cursor-move" />
                        <FileText className="h-5 w-5 text-[#001A5B]" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#001A5B] truncate">
                            {file.name}
                          </p>
                          {file.progress !== undefined && file.progress < 100 && (
                            <div className="mt-1">
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div
                                  className="bg-gradient-to-r from-[#001A5B] to-[#000d2e] h-1.5 rounded-full transition-all"
                                  style={{ width: `${file.progress}%` }}
                                />
                              </div>
                              <p className="text-xs text-gray-500 mt-1 font-medium">
                                Uploading... {file.progress}%
                              </p>
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(file.id)}
                          className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="h-4 w-4 text-red-500" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'sharing' && (
            <div className="py-4">
              <div className="mb-4">
                <Input
                  placeholder="Search name, department, branch"
                  className="w-full border-[#E2E7F0] focus:ring-[#001A5B]/30 focus:border-transparent"
                />
              </div>
              
              <div className="text-center py-12 text-gray-500 bg-gray-50/50 rounded-lg border border-[#E2E7F0]">
                <p className="text-sm font-medium">Share this template with team members</p>
                <p className="text-xs mt-2">Search and add people to share access</p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              className="border-[#E2E7F0] hover:border-gray-300"
            >
              Cancel
            </Button>
            {activeTab === 'details' ? (
              <Button 
                type="button" 
                onClick={() => setActiveTab('sharing')}
                className="bg-gradient-to-r from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
              >
                Next
              </Button>
            ) : (
              <Button 
                type="submit"
                className="bg-gradient-to-r from-[#001A5B] to-[#000d2e] text-white hover:shadow-lg transition-all"
              >
                Create Template
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
