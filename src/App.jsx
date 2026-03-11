import React from 'react'
import { Route, Routes } from 'react-router'
import Navbar from './components/navbar'
import Home from './components/home'
import Hero from './components/hero'
import Footer from './components/footer'


const App = () => {
  return (

   <Routes>
     <Route path="/" element={<Home />} />
        <Route path="navbar" element={<Navbar/>} />
     <Route path="hero" element={<Hero/>} />
     <Route path="Footer" element={< Footer/>} />
    
   </Routes>
  )
}

export default App
