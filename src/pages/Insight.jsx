import React from 'react';

const Insight = () => {
  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center px-4'>
        <h1 className='text-5xl font-bold mb-6 text-[#2699fb]'>Insight Page</h1>
        <p className='text-2xl mb-10'>Understand your data and trends better.</p>
        <div className='max-w-[800px] mx-auto text-left text-xl text-gray-700 leading-relaxed bg-gray-50 p-8 rounded-xl shadow-md'>
          <p className='mb-4'>
            Welcome to Insight. We believe that behind every number is a story waiting to be told. Discover how your users interact with your platform in real-time.
          </p>
          <p>
            Use our advanced machine learning models to predict future trends and stay one step ahead of the competition.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Insight;
