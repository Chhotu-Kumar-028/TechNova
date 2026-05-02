import React from 'react'
import { NavLink } from 'react-router-dom';
import { LuSquareTerminal } from "react-icons/lu";

const Footer = () => {
  const linkClasses = ({ isActive }) => isActive ? 'font-bold text-black block my-2' : 'hover:text-black hover:translate-x-1 transition-transform duration-300 block my-2';

  return (
    <div className='py-[60px] bg-[#2699fb] text-white'>
      <div className='max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4'>
        
        {/* Company Info */}
        <div className='col-span-1'>
          <div className='flex items-center gap-2 text-3xl font-extrabold text-black tracking-tight mb-4'>
              <LuSquareTerminal className='text-4xl text-black' /> 
              <span>Tech<span className='text-white'>Mahindra.</span></span>
          </div>
          <p className='text-white mt-3'>Tech Mahindra is a leading Indian multinational company that provides information technology, networking technology solutions, and business process outsourcing services. Founded in 1986 and headquartered in India, the company serves clients across industries such as telecommunications.</p>
        </div>

        {/* Links Sections */}
        <div className='col-span-1 md:col-span-3 flex justify-between md:justify-around mt-8 md:mt-0'>
          
          <div>
            <h2 className='font-bold text-xl mb-4 text-black'>Solution</h2>
            <ul className='text-white'>
                <li><NavLink to='/analysis' className={linkClasses}>Analysis</NavLink></li>
                <li><NavLink to='/marketing' className={linkClasses}>Marketing</NavLink></li>
                <li><NavLink to='/commerce' className={linkClasses}>Commerce</NavLink></li>
                <li><NavLink to='/insight' className={linkClasses}>Insight</NavLink></li>
            </ul>
          </div>

          <div>
            <h2 className='font-bold text-xl mb-4 text-black'>Support</h2>
            <ul className='text-white'>
                <li><NavLink to='/pricing' className={linkClasses}>Pricing</NavLink></li>
                <li><NavLink to='/documentation' className={linkClasses}>Documentation</NavLink></li>
                <li><NavLink to='/guides' className={linkClasses}>Guides</NavLink></li>
                <li><NavLink to='/api-stats' className={linkClasses}>API Stats</NavLink></li>
            </ul>
          </div>
          
          <div>
            <h2 className='font-bold text-xl mb-4 text-black'>Company</h2>
            <ul className='text-white'>
                <li><NavLink to='/about' className={linkClasses}>About</NavLink></li>
                <li><NavLink to='/blog' className={linkClasses}>Blog</NavLink></li>
                <li><NavLink to='/jobs' className={linkClasses}>Jobs</NavLink></li>
                <li><NavLink to='/press' className={linkClasses}>Press</NavLink></li>
                <li><NavLink to='/careers' className={linkClasses}>Careers</NavLink></li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Footer
