import { useState, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { useTodos } from '../store/useTodos'
import type { Todo } from '../types'
import { Plus, Search, LayoutGrid, List as ListIcon, Trash2 } from 'lucide-react'
import { TodoCard3D } from './Three/TodoCard3D'
import { TodoForm } from './TodoForm'
import { TodoList } from './TodoList'

export function App() {
  const { todos, clearCompleted } = useTodos()
  const [view, setView] = useState<'3d' | 'list'>('3d')
  const [query, setQuery] = useState('')

  const filtered = useMemo((): Todo[] => {
    const q = query.trim().toLowerCase()
    if (!q) return todos
    return todos.filter((t: Todo) =>
      t.title.toLowerCase().includes(q) ||
      (t.description ?? '').toLowerCase().includes(q) ||
      t.tags.some((tag: string) => tag.toLowerCase().includes(q))
    )
  }, [todos, query])

  return (
    <div className="h-full grid grid-rows-[auto,1fr]">
      <header className="p-4">
        <div className="glass rounded-2xl p-4 flex items-center gap-3">
          <div className="flex items-center gap-3 flex-1">
            <div className="text-xl font-semibold tracking-tight">3D Todo</div>
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/60" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search tasks, tags, priority..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-accent-500/50"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setView('list')} className={`p-2 rounded-xl border ${view==='list' ? 'bg-white/10 border-white/20' : 'border-transparent hover:bg-white/5'}`} aria-label="List view">
              <ListIcon className="size-5" />
            </button>
            <button onClick={() => setView('3d')} className={`p-2 rounded-xl border ${view==='3d' ? 'bg-white/10 border-white/20' : 'border-transparent hover:bg-white/5'}`} aria-label="3D view">
              <LayoutGrid className="size-5" />
            </button>
            <button onClick={clearCompleted} className="p-2 rounded-xl border border-transparent hover:bg-white/5" aria-label="Clear completed">
              <Trash2 className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="p-4 grid grid-cols-1 lg:grid-cols-[1fr,420px] gap-4">
        <section className="glass rounded-2xl p-0 overflow-hidden min-h-[420px]">
          <AnimatePresence mode="wait">
            {view === '3d' ? (
              <motion.div key="3d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full">
                <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
                  <color attach="background" args={["#0b0b0c"]} />
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[5, 5, 5]} intensity={1.0} />
                  <TodoCardCloud todos={filtered} />
                  <OrbitControls enableDamping dampingFactor={0.1} />
                </Canvas>
              </motion.div>
            ) : (
              <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-4">
                <TodoList todos={filtered} />
              </motion.div>
            )}
          </AnimatePresence>
        </section>
        <aside className="glass rounded-2xl p-4">
          <h2 className="text-lg font-semibold mb-3">Add Task</h2>
          <TodoForm />
        </aside>
      </main>
    </div>
  )
}

function TodoCardCloud({ todos }: { todos: Todo[] }) {
  // Spread cards in a spiral for visual appeal
  const positions = useMemo(() => {
    const r = 3
    return todos
      .sort((a, b) => a.order - b.order)
      .map((t, i) => {
        const angle = i * 0.7
        const y = (i - todos.length / 2) * 0.2
        return { id: t.id, x: Math.cos(angle) * r, y, z: Math.sin(angle) * r, todo: t }
      })
  }, [todos])

  return (
    <group>
      {positions.map((p, idx) => (
        <TodoCard3D key={p.id} todo={p.todo} position={[p.x, p.y, p.z]} index={idx} />
      ))}
    </group>
  )
}
