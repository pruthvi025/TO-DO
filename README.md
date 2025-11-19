# 3D Todo — Modern UI/UX

An attractive, modern 3D Todo web app built with Vite + React + TypeScript, TailwindCSS, react-three-fiber (Three.js), drei, Framer Motion, and Zustand. Data is persisted locally (offline-first) via localStorage. Switch between an interactive 3D card cloud and a clean list.

## Features
- 3D interactive todo cards (Three.js via react-three-fiber)
- Glassmorphism UI, dark-friendly gradient background
- List and 3D views with smooth transitions
- Priorities, due dates, tags, complete/remove
- Local persistence (offline) with Zustand + persist
- Keyboard and mouse friendly

## Getting Started (Windows PowerShell)

Prereqs: Node.js 18+ recommended.

```powershell
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Next Steps (Optional)
- Wire a backend (e.g., Next.js API or Express) and DB (SQLite/Postgres via Prisma) for multi-device sync.
- Add drag-and-drop reordering and kanban boards.
- Add user accounts + auth.

## Notes
- This project is optimized for a great UX with minimal setup. If you want a server-backed version, I can upgrade this to a full-stack Next.js + Prisma app.
