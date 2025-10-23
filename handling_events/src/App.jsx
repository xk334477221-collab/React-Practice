import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const [name, setName] = useState("XAIN")
  const handleChange = (event) => {
    // setName(event.target.value)
    setForm({...form,[event.target.name]: event.target.value})
    }
const [form, setForm] = useState({email:"", phone:""})
const handleCLick = () => {alert("Hey I am your daddy!")}
const handleMouseOver = () => {alert("Hey I am a mouseOver!")}
  return (
    <>
     <div className="button">
      <button onClick={handleCLick}>Click me</button>
     </div>
     {/* <div className="red" onMouseOver={handleMouseOver}>
      I am a red div
     </div> */}
     <input type="text" name = 'email' value={form.email} onChange={handleChange}/>
     <input type="text" name = 'phone' value={form.phone} onChange={handleChange}/>
    </>
  )
}

export default App
