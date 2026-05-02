import React from 'react'
import { useNavigate } from 'react-router-dom';

const Newsletter = () => {
  const navigate = useNavigate();
  return (
    <div className='bg-[#2699fb] w-full p-4 flex '>
        {/* <div className='max-w-[1240px] grid grid-cols-2'></div> */}
        <div className='text-3xl text-white font-bold '>
            <h1>Want to learn latest IT skills?</h1>
            <p className='text-xl text-white'>Sign up to our newsletter and stay up to date.</p>
             
        </div> 
      <div >
        <div className=' w-90 pl-155 flex gap-5'>
          <input type="text" className='p-3 rounded-xl text-slate-900 bg-white  'placeholder='Email'/>
          <button onClick={() => navigate('/contact')} className='bg-black text-white p-2 rounded-xl w-100'>Get started</button> 
        </div>
        <div className='pl-[620px] text-white mt-4'>
          We care about the protection of your data.Read our
          <p className='text-black'>Privacy policy</p>
        </div>
      </div>
        
    </div>
  )
}

export default Newsletter
