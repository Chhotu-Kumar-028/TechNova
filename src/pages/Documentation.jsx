import React from 'react';

const Documentation = () => {
  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center px-4'>
        <h1 className='text-5xl font-bold mb-6 text-[#2699fb]'>Documentation Page</h1>
        <p className='text-2xl mb-10'>Everything you need to integrate and build.</p>
        <div className='max-w-[800px] mx-auto text-left text-xl text-gray-700 leading-relaxed bg-gray-50 p-8 rounded-xl shadow-md'>
          <p className='mb-4'>
            Welcome to the official documentation. Whether you are building your first integration or looking for advanced configuration details, you will find it here.
          </p>
          <p>
            Our docs are continuously updated by our engineering team to ensure accuracy. Use the search bar to find quick answers, or browse through our comprehensive API references.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Documentation;
