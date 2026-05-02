import React, { useState } from 'react'

const Enroll = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: 'Web Development'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! You have successfully enrolled in the ${formData.course} course. We will contact you soon at ${formData.email}.`);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center px-4'>
        <h1 className='text-5xl font-bold mb-6 text-[#2699fb]'>Enroll Now</h1>
        <p className='text-2xl mb-10'>Fill out the details below to start your learning journey.</p>
        <div className='max-w-[600px] mx-auto bg-gray-50 p-8 rounded-xl shadow-md'>
          <form className='flex flex-col gap-6 text-left' onSubmit={handleSubmit}>
            
            <div className='flex flex-col'>
              <label className='font-bold mb-2'>Full Name</label>
              <input type='text' name='name' value={formData.name} onChange={handleChange} placeholder='Enter your full name' className='p-3 rounded-xl border border-gray-300 w-full' required />
            </div>

            <div className='flex flex-col'>
              <label className='font-bold mb-2'>Email Address</label>
              <input type='email' name='email' value={formData.email} onChange={handleChange} placeholder='Enter your email' className='p-3 rounded-xl border border-gray-300 w-full' required />
            </div>

            <div className='flex flex-col'>
              <label className='font-bold mb-2'>Phone Number</label>
              <input type='tel' name='phone' value={formData.phone} onChange={handleChange} placeholder='Enter your phone number' className='p-3 rounded-xl border border-gray-300 w-full' required />
            </div>

            <div className='flex flex-col'>
              <label className='font-bold mb-2'>Select Course</label>
              <select name='course' value={formData.course} onChange={handleChange} className='p-3 rounded-xl border border-gray-300 w-full bg-white' required>
                <option value="Web Development">Web Development</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Ethical Hacking">Ethical Hacking</option>
              </select>
            </div>

            <button type='submit' className='bg-green-600 text-white p-4 rounded-xl font-bold hover:bg-black duration-300 text-xl mt-4'>Complete Enrollment</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Enroll
