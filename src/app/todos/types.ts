export interface Todo {
  id: string
  title: string
  assignee?: {
    name: string
    avatar: string
  }
  dueDate?: string
  labels?: string[]
  description: string
  status: 'In Progress' | 'In Review' | 'Done'
  section: 'Today' | 'Tomorrow' | 'Next Week' | 'Later'
}

export interface Label {
  id: string
  name: string
  color: string
} 