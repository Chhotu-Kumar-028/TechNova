import React from 'react'

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you shortly.');
  }

  return (
    <div className='py-[100px]'>
      <div className='max-w-[1240px] mx-auto text-center px-4'>
        <h1 className='text-5xl font-bold mb-6 text-[#2699fb]'>Contact Us</h1>
        <p className='text-2xl mb-10'>Get in touch with our team for any inquiries.</p>
        <div className='max-w-[600px] mx-auto'>
          <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
            <input type='text' placeholder='Name' className='p-3 rounded-xl border border-gray-300 w-full' required />
            <input type='email' placeholder='Email' className='p-3 rounded-xl border border-gray-300 w-full' required />
            <textarea placeholder='Message' className='p-3 rounded-xl border border-gray-300 w-full h-32' required></textarea>
            <button type='submit' className='bg-black text-white p-3 rounded-xl font-bold hover:bg-[#2699fb] duration-300'>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
