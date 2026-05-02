import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';
import { LuMenu, LuX, LuSquareTerminal } from "react-icons/lu";

const Header = () => {
  const [nav, setNav] = useState(false);
  const handleNav = () => setNav(!nav);

  const linkClasses = ({ isActive }) => isActive ? 'font-bold text-black border-b-2 border-black pb-1' : 'hover:text-black hover:border-b-2 hover:border-black pb-1 duration-200';

  return (
    <div className='bg-[#2699fb] p-4 relative z-50 shadow-md'>
        <div className='max-w-[1240px] flex justify-between items-center mx-auto'>
            <div className='flex items-center gap-2 text-3xl font-extrabold text-black tracking-tight'>
                <LuSquareTerminal className='text-4xl text-black' /> 
                <span>Tech<span className='text-white'>Mahindra.</span></span>
            </div>
            
            {/* Desktop Menu */}
            <ul className='hidden md:flex text-white gap-8 items-center font-medium'>
                <li><NavLink to="/" className={linkClasses}>Home</NavLink></li>
                <li><NavLink to="/courses" className={linkClasses}>Company</NavLink></li>
                <li><NavLink to="/pricing" className={linkClasses}>Resources</NavLink></li>
                <li><NavLink to="/about" className={linkClasses}>About</NavLink></li>
                <li><NavLink to="/contact" className={linkClasses}>Contact</NavLink></li>
            </ul>

            {/* Hamburger Icon */}
            <div onClick={handleNav} className='md:hidden block cursor-pointer'>
                {nav ? <LuX className='text-white text-3xl' /> : <LuMenu className='text-white text-3xl' />}
            </div>

            {/* Mobile Menu */}
            <ul className={nav ? 'fixed left-0 top-[68px] w-full h-screen bg-[#2699fb] flex flex-col items-center gap-10 pt-10 duration-300 text-white z-50 md:hidden' : 'fixed left-[-100%] top-[68px] w-full h-screen bg-[#2699fb] flex flex-col items-center gap-10 pt-10 duration-300 text-white z-50 md:hidden'}>
                <li onClick={handleNav}><NavLink to="/" className={linkClasses}>Home</NavLink></li>
                <li onClick={handleNav}><NavLink to="/courses" className={linkClasses}>Company</NavLink></li>
                <li onClick={handleNav}><NavLink to="/pricing" className={linkClasses}>Resources</NavLink></li>
                <li onClick={handleNav}><NavLink to="/about" className={linkClasses}>About</NavLink></li>
                <li onClick={handleNav}><NavLink to="/contact" className={linkClasses}>Contact</NavLink></li>
            </ul>
        </div>
    </div>
  )
}

export default Header
