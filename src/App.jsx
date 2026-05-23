
import React, { createContext, useState } from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Home from './Home'
import About from './About'

export const context=createContext()
const App = () => {
    const [name,newname]=useState("")
  return (
    <div>
        <context.Provider value={{name,newname}}>
            <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home />}/>
                <Route path='/home' element={<Home />}/>
                <Route path='/about/:name' element={<About />}/>

            </Routes>
            </BrowserRouter>
        </context.Provider>
      
    </div>
  )
}

export default App

