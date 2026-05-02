import React from 'react'
import { ReactTyped } from "react-typed";
import { useNavigate } from 'react-router-dom';

const Banner = () => {
    const navigate = useNavigate();
    return (
        <div className='bg-[#2699fb] w-full py-[120px]'>
            <div className='max-w-[1240px] mx-auto text-center px-4'>
                <div className='text-xl md:text-[30px] font-bold text-black mb-4 uppercase tracking-widest'>
                    Learn with us
                </div>
                <h1 className='text-white font-extrabold text-5xl md:text-[80px] mb-6 drop-shadow-md'>
                    Grow with us.
                </h1>
                <div className='text-white text-3xl md:text-[60px] font-bold mb-10'>
                    Learn <span className='text-black underline decoration-[#00df9a] decoration-4 underline-offset-8'>
                        <ReactTyped strings={["Web Development", "Digital Marketing", "Ethical Hacking"]}
                            typeSpeed={60}
                            backSpeed={50}
                            loop
                        />
                    </span>
                </div>
                <button onClick={() => navigate('/courses')} className='bg-black text-white px-8 py-4 rounded-full font-bold text-xl hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 shadow-lg'>
                    Get Started Now
                </button>
            </div>
        </div>
    )
}

export default Banner
