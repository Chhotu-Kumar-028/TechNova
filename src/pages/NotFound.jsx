import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='py-[150px] text-center'>
      <h1 className='text-6xl font-bold text-red-500 mb-4'>404</h1>
      <h2 className='text-3xl font-bold mb-6'>Page Not Found</h2>
      <p className='text-xl mb-10'>The page you are looking for does not exist.</p>
      <Link to='/' className='bg-[#2699fb] text-white p-3 rounded-xl font-bold hover:bg-black duration-300'>
        Go Back Home
      </Link>
    </div>
  )
}

export default NotFound
