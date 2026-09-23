'use client'

import { useEffect, useState } from 'react'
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
import { Label } from '@/components/ui/label'

interface AudioDevice {
  deviceId: string
  label: string
}

interface AudioSettingsPanelProps {
  open: boolean
  onClose: () => void
}

export function AudioSettingsPanel({ open, onClose }: AudioSettingsPanelProps) {
  const [inputs, setInputs] = useState<AudioDevice[]>([])
  const [outputs, setOutputs] = useState<AudioDevice[]>([])
  const [selectedInput, setSelectedInput] = useState('')
  const [selectedOutput, setSelectedOutput] = useState('')
  const [outputSelectionSupported, setOutputSelectionSupported] = useState(true)

  useEffect(() => {
    if (open) {
      // List audio devices
      navigator.mediaDevices.enumerateDevices().then((devices) => {
        const inputDevices = devices
          .filter((d) => d.kind === 'audioinput')
          .map((d) => ({
            deviceId: d.deviceId,
            label: d.label || `Microphone ${d.deviceId.slice(0, 6)}`,
          }))
        
        const outputDevices = devices
          .filter((d) => d.kind === 'audiooutput')
          .map((d) => ({
            deviceId: d.deviceId,
            label: d.label || `Speaker ${d.deviceId.slice(0, 6)}`,
          }))

        setInputs(inputDevices)
        setOutputs(outputDevices)
        
        if (inputDevices[0]) setSelectedInput(inputDevices[0].deviceId)
        if (outputDevices[0]) setSelectedOutput(outputDevices[0].deviceId)
      })

      // Check if setSinkId is supported
      const testEl = document.createElement('audio')
      setOutputSelectionSupported(typeof (testEl as any).setSinkId === 'function')
    }
  }, [open])

  const handleInputChange = (deviceId: string) => {
    setSelectedInput(deviceId)
    // TODO: When backend is connected, call phone.setAudioInputDevice(deviceId)
  }

  const handleOutputChange = (deviceId: string) => {
    setSelectedOutput(deviceId)
    // TODO: When backend is connected, call phone.setAudioOutputDevice(deviceId)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Audio Settings</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="microphone" className="text-sm font-medium">
              Microphone
            </Label>
            <Select value={selectedInput} onValueChange={handleInputChange}>
              <SelectTrigger id="microphone">
                <SelectValue placeholder="Select microphone" />
              </SelectTrigger>
              <SelectContent>
                {inputs.map((device) => (
                  <SelectItem key={device.deviceId} value={device.deviceId}>
                    {device.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="speaker" className="text-sm font-medium">
              Speaker
            </Label>
            <Select
              value={selectedOutput}
              onValueChange={handleOutputChange}
              disabled={!outputSelectionSupported}
            >
              <SelectTrigger id="speaker">
                <SelectValue placeholder="Select speaker" />
              </SelectTrigger>
              <SelectContent>
                {outputs.map((device) => (
                  <SelectItem key={device.deviceId} value={device.deviceId}>
                    {device.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {!outputSelectionSupported && (
              <p className="text-xs text-red-500">
                This browser doesn&apos;t support in-app speaker selection — use your system
                sound settings instead.
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
