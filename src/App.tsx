import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div>
          <h1>About Me</h1>
          <p> Software Engineering student at University of Auckland </p>
          <p> hi </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>

      <section id="projects">
        <h1>Projects</h1>
        <p>Here's some stuff I have been working on</p>
      </section>
    </>
  )
}

export default App
