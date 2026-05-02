import React from 'react';

const Guides = () => {
  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center px-4'>
        <h1 className='text-5xl font-bold mb-6 text-[#2699fb]'>Guides Page</h1>
        <p className='text-2xl mb-10'>Step-by-step instructions for success.</p>
        <div className='max-w-[800px] mx-auto text-left text-xl text-gray-700 leading-relaxed bg-gray-50 p-8 rounded-xl shadow-md'>
          <p className='mb-4'>
            Explore our collection of in-depth guides designed to take you from beginner to expert. We cover everything from initial setup to advanced workflow automation.
          </p>
          <p>
            Each guide is accompanied by practical examples and code snippets so you can follow along and apply what you learn immediately.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Guides;
