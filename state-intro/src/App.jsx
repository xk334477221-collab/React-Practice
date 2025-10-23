import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(1)

  return (
    <>
      <div>The count is {count}</div>
      <button onClick={()=> {setCount(count * 1000)}}>Update Count

      </button>
    </>
  )
}

export default App
