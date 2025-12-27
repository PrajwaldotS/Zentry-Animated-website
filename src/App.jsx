import React from 'react'
import Hero from './Components/Hero'
import About from './Components/About'
import Features from './Components/Features'
import Story from './Components/Story'
import Contact from './Components/Contact' 
import Footer from './Components/Footer'
import NavBar from './Components/Navbar'

const App = () => {
  return (
   <main>
    <NavBar/>
    <Hero />
    <About/>
    <Features/>
    <Story/>
    <Contact/>
    <Footer/>
   </main>
  )
}

export default App
