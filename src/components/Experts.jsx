import React from 'react'
import laptop from '../assets/img/laptop.jpeg'
import { useNavigate } from 'react-router-dom';

const Experts = () => {
  const navigate = useNavigate();
  return (
    <div className='max-w-[1240px] mx-auto my-10  h-[200px] grid grid-cols-2'>
      <div className='col-span-1 w-[90%]'>
        <img src={laptop} alt="" />
      </div>
      <div className='col-span-1'>
        <h1 className='text-[#00df9a] font-bold text-3xl'>LEARN FROM EXPORT</h1>

        <p className='text-2xl'>In development, experts teach us to focus on strong fundamentals, think logically, and solve problems step by step instead of just writing code. They show the importance of clean, readable code, best practices, and real-world thinking like performance and user experience.</p>
        <button onClick={() => navigate('/pricing')} className='bg-black text-white p-2 rounded-xl w-[30%] mt-0.5'>Get started</button>
      </div>
      


    </div>
  )
}

export default Experts
