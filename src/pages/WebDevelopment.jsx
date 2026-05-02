import React from 'react'
import { useNavigate } from 'react-router-dom';

const WebDevelopment = () => {
  const navigate = useNavigate();
  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center px-4'>
        <h1 className='text-5xl font-bold mb-6 text-red-500'>Web Development</h1>
        <p className='text-2xl mb-10'>Master the art of building stunning, responsive, and dynamic websites.</p>
        <div className='max-w-[800px] mx-auto text-left text-xl text-gray-700 leading-relaxed bg-gray-50 p-8 rounded-xl shadow-md'>
          <p className='mb-4'>
            Our Web Development course covers everything from basic HTML, CSS, and JavaScript to advanced frontend frameworks like React and backend technologies like Node.js.
          </p>
          <p className='mb-8'>
            Whether you are a beginner looking to start your coding journey or a professional wanting to upgrade your skills, this course provides hands-on projects and expert guidance to help you succeed.
          </p>
          <div className='text-center'>
            <button onClick={() => navigate('/enroll')} className='bg-green-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-black duration-300'>Enroll Now</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WebDevelopment
