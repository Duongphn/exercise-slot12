import { useState } from 'react'
import './App.css'
import EventHandlingDemo from './components/EventHandlingDemo'
import RenderAndCommitDemo from './components/RenderAndCommitDemo'
import SnapshotDemo from './components/SnapshotDemo'
import PropTypesDemo from './components/PropTypesDemo'

const DEMOS = [
  { id: 'ex16', label: 'Ex 16 · Event Handling', Component: EventHandlingDemo },
  { id: 'ex17', label: 'Ex 17 · Render & Commit', Component: RenderAndCommitDemo },
  { id: 'ex18', label: 'Ex 18 · State Snapshot', Component: SnapshotDemo },
  { id: 'ex19', label: 'Ex 19 · PropTypes', Component: PropTypesDemo },
]

function App() {
  const [active, setActive] = useState('ex16')

  const ActiveDemo = DEMOS.find((d) => d.id === active).Component

  return (
    <div className="app">
      <h1 className="app-title">React Exercises 16–19</h1>
      <nav className="demo-menu">
        {DEMOS.map((demo) => (
          <button
            key={demo.id}
            type="button"
            className={demo.id === active ? 'active' : ''}
            onClick={() => setActive(demo.id)}
          >
            {demo.label}
          </button>
        ))}
      </nav>
      <main className="demo-stage">
        <ActiveDemo />
      </main>
    </div>
  )
}

export default App
