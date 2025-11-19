import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from '../utils/nanoid'
import type { Todo, Priority } from '../types'

interface TodosState {
  todos: Todo[]
  add: (input: { title: string; description?: string; priority?: Priority; dueDate?: string; tags?: string[] }) => void
  toggle: (id: string) => void
  update: (id: string, patch: Partial<Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>>) => void
  remove: (id: string) => void
  reorder: (idsInOrder: string[]) => void
  clearCompleted: () => void
}

export const useTodos = create<TodosState>()(persist((set: (fn: (state: TodosState) => Partial<TodosState>) => void, _get: () => TodosState) => ({
  todos: [],
  add: ({ title, description, priority = 'medium', dueDate, tags = [] }: { title: string; description?: string; priority?: Priority; dueDate?: string; tags?: string[] }) => set((state: TodosState) => {
    const now = new Date().toISOString()
    const next: Todo = {
      id: nanoid(),
      title, description,
      completed: false,
      priority,
      dueDate,
      tags,
      order: state.todos.length,
      createdAt: now,
      updatedAt: now,
    }
    return { todos: [...state.todos, next] }
  }),
  toggle: (id: string) => set((state: TodosState) => ({
    todos: state.todos.map((t: Todo) => t.id === id ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() } : t)
  })),
  update: (id: string, patch: Partial<Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>>) => set((state: TodosState) => ({
    todos: state.todos.map((t: Todo) => t.id === id ? { ...t, ...patch, updatedAt: new Date().toISOString() } : t)
  })),
  remove: (id: string) => set((state: TodosState) => ({ todos: state.todos.filter((t: Todo) => t.id !== id) })),
  reorder: (ids: string[]) => set((state: TodosState) => ({
    todos: ids.map((id, idx) => ({ ...state.todos.find((t: Todo) => t.id === id)!, order: idx })) as Todo[]
  })),
  clearCompleted: () => set(state => ({ todos: state.todos.filter(t => !t.completed) }))
}), { name: 'todos-3d-app' }))
