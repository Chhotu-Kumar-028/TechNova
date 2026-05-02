import React from 'react';

const Jobs = () => {
  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center px-4'>
        <h1 className='text-5xl font-bold mb-6 text-[#2699fb]'>Jobs Page</h1>
        <p className='text-2xl mb-10'>Join our growing team.</p>
        <div className='max-w-[800px] mx-auto text-left text-xl text-gray-700 leading-relaxed bg-gray-50 p-8 rounded-xl shadow-md'>
          <p className='mb-4'>
            We are always on the lookout for talented individuals who are passionate about technology and innovation.
          </p>
          <p>
            Browse our open positions across engineering, design, marketing, and sales. We offer competitive salaries, flexible working hours, and a culture that fosters continuous learning.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Jobs;
