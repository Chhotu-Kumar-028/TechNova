import React from 'react'
import CourseCard from './CourseCard';

const Plans = () => {
  return (
    <div className='py-[100px]'>
        <div className='max-w-[1240px] grid grid-cols-1 md:grid-cols-3 mx-auto gap-8 px-4'>
            <CourseCard 
                title="Web Development"
                price="149"
                descriptionLines={[
                    "Web developers focus on design,",
                    "functionality, and user experience.",
                    "Frontend development handles what users see on the screen."
                ]}
                route="/web-development"
                isHighlighted={false}
            />
            <CourseCard 
                title="Digital Marketing"
                price="149"
                descriptionLines={[
                    "Digital marketing is the promotion of products and services",
                    "using online platforms such as websites, social media, search engines, and email.",
                    "It helps businesses reach a wider audience"
                ]}
                route="/digital-marketing"
                isHighlighted={true}
            />
            <CourseCard 
                title="Ethical Hacking"
                price="149"
                descriptionLines={[
                    "Ethical hackers use their skills to protect data, prevent cyber attacks",
                    "Improve system security by fixing vulnerabilities.",
                    "Ethical hacking is the practice of legally testing computer systems"
                ]}
                route="/ethical-hacking"
                isHighlighted={false}
            />
        </div>
    </div>
  )
}

export default Plans
