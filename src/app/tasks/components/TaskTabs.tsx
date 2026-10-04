'use client'

interface TaskTabsProps {
  activeTab: 'activity' | 'providers' | 'documents'
  onTabChange: (tab: 'activity' | 'providers' | 'documents') => void
  providersCount: number
  documentsCount: { completed: number; total: number }
}

export function TaskTabs({ activeTab, onTabChange, providersCount, documentsCount }: TaskTabsProps) {
  return (
    <div className="border-b border-[#E2E7F0] mb-6">
      <div className="flex space-x-8">
        <button 
          className={`pb-4 transition-colors ${
            activeTab === 'activity' 
              ? 'text-[#001A5B] border-b-2 border-[#001A5B] font-medium' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => onTabChange('activity')}
        >
          Activity
        </button>
        <button 
          className={`pb-4 transition-colors ${
            activeTab === 'providers' 
              ? 'text-[#001A5B] border-b-2 border-[#001A5B] font-medium' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => onTabChange('providers')}
        >
          Providers ({providersCount})
        </button>
        <button 
          className={`pb-4 transition-colors ${
            activeTab === 'documents' 
              ? 'text-[#001A5B] border-b-2 border-[#001A5B] font-medium' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => onTabChange('documents')}
        >
          Documents ({documentsCount.completed}/{documentsCount.total})
        </button>
      </div>
    </div>
  )
} 