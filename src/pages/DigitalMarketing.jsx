import React from 'react'
import { useNavigate } from 'react-router-dom';

const DigitalMarketing = () => {
  const navigate = useNavigate();
  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center px-4'>
        <h1 className='text-5xl font-bold mb-6 text-red-500'>Digital Marketing</h1>
        <p className='text-2xl mb-10'>Learn to grow businesses and reach wider audiences online.</p>
        <div className='max-w-[800px] mx-auto text-left text-xl text-gray-700 leading-relaxed bg-gray-50 p-8 rounded-xl shadow-md'>
          <p className='mb-4'>
            Digital marketing is the heartbeat of modern business. In this course, you will learn SEO, Social Media Marketing, Email Campaigns, and Content Strategy.
          </p>
          <p className='mb-8'>
            Get practical experience running ads, analyzing data, and crafting compelling narratives that convert viewers into loyal customers.
          </p>
          <div className='text-center'>
            <button onClick={() => navigate('/enroll')} className='bg-green-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-black duration-300'>Enroll Now</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DigitalMarketing
