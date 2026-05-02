import React from 'react'
import { useNavigate } from 'react-router-dom';

const EthicalHacking = () => {
  const navigate = useNavigate();
  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center px-4'>
        <h1 className='text-5xl font-bold mb-6 text-red-500'>Ethical Hacking</h1>
        <p className='text-2xl mb-10'>Protect data, prevent cyber attacks, and secure digital infrastructure.</p>
        <div className='max-w-[800px] mx-auto text-left text-xl text-gray-700 leading-relaxed bg-gray-50 p-8 rounded-xl shadow-md'>
          <p className='mb-4'>
            Cybersecurity is more critical than ever. This course dives deep into network security, vulnerability assessment, penetration testing, and risk mitigation.
          </p>
          <p className='mb-8'>
            Learn how hackers think and use that knowledge legally to fortify systems. Gain the practical skills needed to become a trusted security professional.
          </p>
          <div className='text-center'>
            <button onClick={() => navigate('/enroll')} className='bg-green-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-black duration-300'>Enroll Now</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EthicalHacking
