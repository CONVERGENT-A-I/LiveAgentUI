import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h2>
      <p className="text-gray-600 mb-8">Could not find requested resource</p>
      <Link href="/">
        <Button className="flex items-center space-x-2">
          <Home className="h-4 w-4" />
          <span>Return Home</span>
        </Button>
      </Link>
    </div>
  )
} 