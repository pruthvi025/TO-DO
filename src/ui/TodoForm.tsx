import { useState } from 'react'
import { useTodos } from '../store/useTodos'
import type { Priority } from '../types'

export function TodoForm() {
  const add = useTodos(s => s.add)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState<string>('')
  const [tags, setTags] = useState<string>('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    add({ title: title.trim(), description: description.trim() || undefined, priority, dueDate: dueDate || undefined, tags: tags.split(',').map(t => t.trim()).filter(Boolean) })
    setTitle(''); setDescription(''); setPriority('medium'); setDueDate(''); setTags('')
  }

  return (
    <form onSubmit={submit} className="grid gap-3">
      <input className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-accent-500/50" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-accent-500/50" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <div className="grid grid-cols-2 gap-2">
        <select className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 outline-none" value={priority} onChange={e => setPriority(e.target.value as Priority)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input type="date" className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 outline-none" value={dueDate} onChange={e => setDueDate(e.target.value)} />
      </div>
      <input className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 outline-none" placeholder="Tags (comma separated)" value={tags} onChange={e => setTags(e.target.value)} />
      <button type="submit" className="px-3 py-2 rounded-xl bg-accent-600 hover:bg-accent-500 transition font-medium">Add Task</button>
    </form>
  )
}
