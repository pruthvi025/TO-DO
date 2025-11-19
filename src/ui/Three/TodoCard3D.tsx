import { useRef } from 'react'
import { Html, RoundedBox, Float } from '@react-three/drei'
import { ThreeEvent, useFrame } from '@react-three/fiber'
import { useTodos } from '../../store/useTodos'
import type { Todo } from '../../types'

export function TodoCard3D({ todo, position, index }: { todo: Todo; position: [number, number, number]; index: number }) {
  const ref = useRef<any>()
  const toggle = useTodos(s => s.toggle)

  useFrame(({ mouse }) => {
    if (!ref.current) return
    const [x, y] = [mouse.x, mouse.y]
    ref.current.rotation.x = y * -0.2
    ref.current.rotation.y = x * 0.3
  })

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    toggle(todo.id)
  }

  return (
    <group ref={ref} position={position as any} onClick={onClick}>
      <Float speed={1 + index * 0.02} rotationIntensity={0.1} floatIntensity={0.6}>
        <RoundedBox args={[2.4, 1.4, 0.2]} radius={0.1} smoothness={4}>
          <meshStandardMaterial color={todo.completed ? '#1e3a8a' : '#111827'} roughness={0.6} metalness={0.1} />
        </RoundedBox>
        <Html transform occlude distanceFactor={8} position={[0, 0, 0.13] as any} style={{ width: 220 }}>
          <div className="p-3 select-none">
            <div className="text-sm text-white/70 mb-1">{todo.priority.toUpperCase()} • {todo.dueDate ? new Date(todo.dueDate).toLocaleDateString() : 'No due'}</div>
            <div className="text-base font-semibold leading-tight mb-1 line-clamp-2">{todo.title}</div>
            {todo.tags.length > 0 && (
              <div className="flex gap-1 flex-wrap">
                {todo.tags.slice(0, 3).map((tag: string) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/10 border border-white/10">#{tag}</span>
                ))}
              </div>
            )}
          </div>
        </Html>
      </Float>
    </group>
  )
}
