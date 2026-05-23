
import React, { useContext } from 'react'
import { context } from './App'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const {name,newname}=useContext(context)
    const navigate=useNavigate()

    const handleclick=()=>{
        navigate(`/about/$name`)
    }

  return (
    <div>
        <h1>Home page</h1>
        <input 
        type='text'
        placeholder='enter your name'
        value={name}
        onChange={(e)=>newname(e.target.value)}/>
    

    <button onClick={handleclick}>add</button>
    </div>
  )
}

export default Home

