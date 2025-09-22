import { useState } from 'react'

import './App.css'
import Home from './pages/Home'
import About from './pages/about'
import Contact from './pages/Contact'
import Services from './pages/Services'
import { BrowserRouter , Route, Routes, Link } from 'react-router-dom'



function App() {
  

  return (
    <div>
    <BrowserRouter>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/about' element={<About/>}/>
  <Route path='/contact' element={<Contact/>}/>
  <Route path='/services' element={<Services/>}/>
</Routes>



  </BrowserRouter>
    </div>
  )
}

export default App
