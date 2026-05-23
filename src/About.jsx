import React, { useContext } from 'react'
import { context } from './App'

const About = () => {
   const {name}=useContext(context)
  return (
    <div>
        <h1>name is {name}</h1>
    </div>
  )
}

export default About
