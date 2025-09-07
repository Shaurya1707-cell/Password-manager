import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-black  text-white flex justify-between items-center px-4 h-10'>
        <div className="logo font-bold">
          <span className='text-green-700'>&lt;</span>
          PMA
          <span className='text-green-700'>P/&gt;</span>
          </div>
      <ul>
        <li className='flex gap-7 text-4xl'>
            <a href="/" className='hover:font-bold'><img src="icons/home.png" alt="home" /></a>
            <a href="#" className='hover:font-bold'><img src="icons/info.png" alt="about" /> </a>
            <a href="#" className='hover:font-bold '><img src="icons/contact.png" alt="Contact us" /></a>
            
        </li>
      </ul>
      <button className='hover:cursor-pointer justify-center items-center   rounded-full'>
        <img className=' w-17 px-4 py-7' src="icons/github-mark-white.png" alt="github logo" />
      </button>
          </nav>
  )
}

export default Navbar
