import React from 'react'

const Navbar = () => {
  return (
    <>
    <nav className="w-full fixed bg-black/87 text-[#c6a16e] border-b border-[#2a1d0f]">
      <div className="max-w-[`1400px] mx-auto flex items-center justify-between px-10 py-4">
        
        {/* Logo */}
        <h1 className="text-3xl tracking-[0.4em] font-serif font-cinzel font-bold">
          AURA
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-12 text-sm tracking-[0.25em]">
          <li className="hover:text-white cursor-pointer">COLLECTIONS</li>
          <li className="hover:text-white cursor-pointer">JEWELS</li>
          <li className="hover:text-white cursor-pointer">OUR STORY</li>
          <li className="hover:text-white cursor-pointer">REVIEWS</li>
          <li className="hover:text-white cursor-pointer">CONTACT</li>
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-6">
            
         
        </div>

      </div>
    </nav>
    </>
  )
}

export default Navbar