'use client'

interface TaskTabsProps {
  activeTab: 'activity' | 'providers' | 'documents'
  onTabChange: (tab: 'activity' | 'providers' | 'documents') => void
  providersCount: number
  documentsCount: { completed: number; total: number }
}

export function TaskTabs({ activeTab, onTabChange, providersCount, documentsCount }: TaskTabsProps) {
  return (
    <div className="border-b border-gray-200 mb-6">
      <div className="flex space-x-8">
        <button 
          className={`pb-4 ${
            activeTab === 'activity' 
              ? 'text-blue-600 border-b-2 border-blue-600 font-medium' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => onTabChange('activity')}
        >
          Activity
        </button>
        <button 
          className={`pb-4 ${
            activeTab === 'providers' 
              ? 'text-blue-600 border-b-2 border-blue-600 font-medium' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => onTabChange('providers')}
        >
          Providers ({providersCount})
        </button>
        <button 
          className={`pb-4 ${
            activeTab === 'documents' 
              ? 'text-blue-600 border-b-2 border-blue-600 font-medium' 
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