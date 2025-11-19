export type Priority = 'low' | 'medium' | 'high'

export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: Priority
  dueDate?: string
  tags: string[]
  order: number
  createdAt: string
  updatedAt: string
}
