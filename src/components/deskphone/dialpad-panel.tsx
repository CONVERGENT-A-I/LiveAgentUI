'use client'

import { useState } from 'react'
import {
  Phone,
  Mic,
  MicOff,
  Volume2,
  Settings,
  RotateCcw,
  Bell,
  BellOff,
  Pause,
  Play,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AudioSettingsPanel } from './audio-settings-panel'

const DIAL_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']

interface DialpadPanelProps {
  onDial?: (number: string) => void
  onRedial?: () => void
  lastDialedNumber?: string | null
  isCallActive?: boolean
  isMuted?: boolean
  isOnHold?: boolean
  onMuteToggle?: () => void
  onHoldToggle?: () => void
  muteRing?: boolean
  onMuteRingToggle?: () => void
  dndEnabled?: boolean
  onDndToggle?: (enabled: boolean) => void
}

export function DialpadPanel({
  onDial,
  onRedial,
  lastDialedNumber = null,
  isCallActive = false,
  isMuted = false,
  isOnHold = false,
  onMuteToggle,
  onHoldToggle,
  muteRing = false,
  onMuteRingToggle,
  dndEnabled = false,
  onDndToggle,
}: DialpadPanelProps) {
  const [input, setInput] = useState('')
  const [audioSettingsOpen, setAudioSettingsOpen] = useState(false)

  const handleKeyPress = (key: string) => {
    setInput((prev) => prev + key)
  }

  const handleCall = () => {
    if (!input) return
    onDial?.(input)
    setInput('')
  }

  const handleRedial = () => {
    if (!lastDialedNumber) return
    onRedial?.()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input) {
      handleCall()
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg rounded-xl bg-white p-8 shadow-sm">
      {/* Top Controls Row */}
      <div className="mb-6 flex gap-2">
        <Input
          placeholder="Enter Name, Phone"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1"
        />

        {/* Redial */}
        <Button
          variant="outline"
          size="icon"
          onClick={handleRedial}
          disabled={!lastDialedNumber}
          title={lastDialedNumber ? `Redial ${lastDialedNumber}` : 'No previous call'}
        >
          <RotateCcw className="h-4 w-4" />
        </Button>

        {/* Mute Ring */}
        <Button
          variant={muteRing ? 'default' : 'outline'}
          size="icon"
          onClick={onMuteRingToggle}
          title="Mute ring"
        >
          {muteRing ? <BellOff className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
        </Button>

        {/* Audio Settings */}
        <Button
          variant="outline"
          size="icon"
          onClick={() => setAudioSettingsOpen(true)}
          title="Audio settings"
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>

      {/* Status Selector */}
      <div className="mb-6 flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
        <span className="text-sm text-gray-600">Status</span>
        <Select
          value={dndEnabled ? 'dnd' : 'available'}
          onValueChange={(val) => onDndToggle?.(val === 'dnd')}
        >
          <SelectTrigger className="h-auto w-auto border-0 bg-transparent p-0 text-sm font-medium shadow-none">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="dnd">Do not disturb</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Number Display */}
      <p className="mb-8 text-center text-3xl font-semibold text-gray-900">
        {input || 'Enter number'}
      </p>

      {/* Dialpad Grid */}
      <div className="mb-8 grid grid-cols-3 justify-items-center gap-4">
        {DIAL_KEYS.map((key) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-2xl font-medium transition-colors hover:bg-gray-200 active:bg-gray-300"
          >
            {key}
          </button>
        ))}
      </div>

      {/* Call Controls */}
      <div className="flex items-center justify-center gap-4">
        {/* Call/Hangup Button */}
        <Button
          size="lg"
          onClick={handleCall}
          disabled={!input}
          className="h-16 w-16 rounded-full bg-green-500 hover:bg-green-600"
        >
          <Phone className="h-6 w-6" />
        </Button>

        {/* Mute Button - Active during call */}
        <Button
          size="lg"
          variant={isMuted ? 'default' : 'outline'}
          onClick={onMuteToggle}
          disabled={!isCallActive}
          className="h-14 w-14 rounded-full"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </Button>

        {/* Hold Button - Active during call */}
        <Button
          size="lg"
          variant={isOnHold ? 'default' : 'outline'}
          onClick={onHoldToggle}
          disabled={!isCallActive}
          className="h-14 w-14 rounded-full"
          title={isOnHold ? 'Resume' : 'Hold'}
        >
          {isOnHold ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
        </Button>

        {/* Speaker Settings */}
        <Button
          size="lg"
          variant="outline"
          onClick={() => setAudioSettingsOpen(true)}
          className="h-14 w-14 rounded-full"
          title="Speaker settings"
        >
          <Volume2 className="h-5 w-5" />
        </Button>
      </div>

      {/* Audio Settings Dialog */}
      <AudioSettingsPanel
        open={audioSettingsOpen}
        onClose={() => setAudioSettingsOpen(false)}
      />
    </div>
  )
}
