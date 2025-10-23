import React from 'react'
import './Card.css'
const Card = (props) => {
  return (
    <div className='card'>
      <img src="https://images.ctfassets.net/qyg0c6wmz8bn/1sDhu7y8r1Ly6PKAeLvn2C/c99a72274ccd9efe084355120ba5ca6f/programming-coding---study-online-banner.jpeg?w=3840&q=75&fm=webp" alt="shutup" width={333} style={{border:"2px solid black" }}/>
      <h1>{props.title}</h1>
      <p>{props.description}</p>
    </div>
  )
}

export default Card
