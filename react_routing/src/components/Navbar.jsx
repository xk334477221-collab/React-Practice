import React from 'react'
import { NavLink } from 'react-router-dom'
// 
const Navbar = () => {
  
  return (
    <div>
      <nav>

          <li><NavLink className={(e)=>{return e.isActive?"red":""}} to="/">Home</NavLink></li>
          <li><NavLink className={(e)=>{return e.isActive?"red":""}} to="/Login">Login</NavLink></li>
          <li><NavLink className={(e)=>{return e.isActive?"red":""}} to="/About">About</NavLink></li>

      </nav>
    </div>
  )
}

export default Navbar
