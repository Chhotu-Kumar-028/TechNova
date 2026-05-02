import React from 'react';

const ApiStats = () => {
  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center px-4'>
        <h1 className='text-5xl font-bold mb-6 text-[#2699fb]'>API Stats Page</h1>
        <p className='text-2xl mb-10'>Monitor your integration performance.</p>
        <div className='max-w-[800px] mx-auto text-left text-xl text-gray-700 leading-relaxed bg-gray-50 p-8 rounded-xl shadow-md'>
          <p className='mb-4'>
            Welcome to the API Stats dashboard. Track uptime, request limits, latency, and error rates across all your active API endpoints in real-time.
          </p>
          <p>
            We guarantee 99.99% uptime. Use these statistics to debug integration issues, optimize your request payloads, and ensure your services run smoothly round the clock.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ApiStats;
