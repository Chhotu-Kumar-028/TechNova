import React from 'react'
import Experts from '../components/Experts'

const Courses = () => {
  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center mb-10'>
        <h1 className='text-5xl font-bold mb-6 text-[#2699fb]'>Our Courses</h1>
        <p className='text-2xl'>Explore our wide range of professional courses to kickstart your career.</p>
      </div>
      <Experts />
    </div>
  )
}

export default Courses
