import React from 'react'
import './HomeHero.css'

const HomeHero:React.FC = () => {
  return (
    <div className='hero'>
      <div className="hero-section">
        <h1>Welcome to the Place</h1>
        <p>Where every plate is art</p>
        <button>Explore More</button>
      </div>
      <div className="hero-image">
         <img src='https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687' alt='foodimage' />
      </div>
    </div>
  )
}

export default HomeHero
