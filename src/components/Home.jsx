import React from 'react'
import Navbar from './navbar'
import Hero from './hero'
import Collection from './pages/collection'
import Footer from './footer'

const home = () => {
  return (
    <>
   <Navbar/>
   <Hero/>
   <Collection/>
   <Footer/>
    </>
  )
}

export default home