import { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTodos } from '../store/useTodos'
import type { Todo } from '../types'

export function TodoList({ todos }: { todos: Todo[] }) {
  const { toggle, remove } = useTodos()

  const sorted = useMemo(() => [...todos].sort((a, b) => a.order - b.order), [todos])

  return (
    <ul className="grid gap-2">
      <AnimatePresence>
        {sorted.map(t => (
          <motion.li key={t.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3">
              <input aria-label="Toggle complete" type="checkbox" checked={t.completed} onChange={() => toggle(t.id)} />
              <div>
                <div className="font-medium">{t.title}</div>
                {t.description && <div className="text-sm text-white/70">{t.description}</div>}
              </div>
            </div>
            <button onClick={() => remove(t.id)} className="text-white/60 hover:text-white/90">Remove</button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
