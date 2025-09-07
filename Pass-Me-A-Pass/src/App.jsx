
import React from 'react'

import './App.css'
import Navbar from './component/Navbar'
import Manager from './component/Manager'
import Footer from './component/Footer'




function App() {
  
  return (
    <>
      <Navbar />
      <div className="absolute inset-0 -z-10 h-[110%] w-[100%] items-center  [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)] text-white">

      <Manager />
      </div>
      <Footer />
    </>
  )
}

export default App
