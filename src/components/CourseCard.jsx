import React from 'react'
import { useNavigate } from 'react-router-dom';

const CourseCard = ({ title, price, descriptionLines, route, isHighlighted }) => {
  const navigate = useNavigate();

  return (
    <div className={`shadow-xl h-[450px] hover:scale-105 duration-500 text-center items-center text-3xl ${isHighlighted ? 'bg-gray-100' : ''}`}>
      <p className='text-3xl text-red-500 pt-8'>{title}</p>
      <div>
        <p className='text-5xl mt-9 font-bold'>${price}</p>
      </div>
      <div className='mt-10'>
        {descriptionLines.map((line, index) => (
          <p key={index} className={`text-xl ${index === 0 ? '' : 'mt-5'}`}>{line}</p>
        ))}
      </div>
      <button 
        onClick={() => navigate(route)} 
        className={`${isHighlighted ? 'bg-black text-green-600' : 'bg-green-600 text-black'} pl-8 pr-8 p-2 rounded-xl mt-6`}
      >
        Start trial
      </button>
    </div>
  )
}

export default CourseCard
