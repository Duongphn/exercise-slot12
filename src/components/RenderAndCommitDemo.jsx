import { useState } from 'react'

// Exercise 17: Demo about Render and Commit
// When the button is clicked and state updates, React triggers reconciliation:
// it compares the previous virtual DOM with the new one and commits only the
// changes (here, the updated count) to the real DOM.
const RenderAndCommitDemo = () => {
  const [count, setCount] = useState(0)

  const handleClick = () => {
    setCount(count + 1)
  }

  return (
    <div>
      <h1>Render and Commit Demo</h1>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
  )
}

export default RenderAndCommitDemo
