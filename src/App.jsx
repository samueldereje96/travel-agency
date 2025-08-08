import React from 'react'
import NavBar from './Components/NavBar'
import HeroSection from './Components/HeroSection'
import Category from './Components/Category/Category'
import Destination from './Components/Destination/Destination'
import Booking from './Components/Booking'
import Partners from './Components/Partners'
import Contact from './Components/Contact'
import Footer from './Components/Footer'
import Testimonial from './Components/Testimonial/Testimonial'

const App = () => {
  return (
    <>
      <NavBar />
      <HeroSection />
      <Category />
      <Destination />
      <Booking />
      <Testimonial />
      <Partners />
      <Contact />
      <Footer />
    </>
  )
}

export default App