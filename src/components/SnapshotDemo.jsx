import { useState } from 'react'

// Exercise 18: Demo about State as a Snapshot
const SnapshotDemo = () => {
  const [count, setCount] = useState(0)
  const [snapshot, setSnapshot] = useState(null)

  const handleIncrement = () => {
    setCount(count + 1)
  }

  const handleSnapshot = () => {
    setSnapshot(count)
  }

  const handleRestore = () => {
    if (snapshot !== null) {
      setCount(snapshot)
    }
  }

  return (
    <div>
      <h1>State as a Snapshot Demo</h1>
      <p>Count: {count}</p>
      <p>Snapshot: {snapshot === null ? '(none)' : snapshot}</p>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleSnapshot}>Take Snapshot</button>
      <button onClick={handleRestore}>Restore Snapshot</button>
    </div>
  )
}

export default SnapshotDemo
