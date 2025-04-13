'use client'

import { Bot, Clock, Zap } from 'lucide-react'
import Image from 'next/image'

interface AssistantCardProps {
  name: string
  model: string
  cost: number
  latency: number
  imageId: number
}

export function AssistantCard({ name, model, cost, latency, imageId }: AssistantCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start space-x-4">
        <Image
          src={`https://picsum.photos/id/${imageId}/64/64`}
          alt={name}
          width={64}
          height={64}
          className="rounded-lg"
        />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
          <p className="text-sm text-gray-500 mt-1">{model}</p>
          
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4 text-yellow-500" />
              <span className="text-sm text-gray-600">${cost.toFixed(2)}/1k tokens</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-gray-600">{latency}ms latency</span>
            </div>
          </div>
        </div>
        
        <Bot className="h-5 w-5 text-purple-500" />
      </div>
    </div>
  )
} 