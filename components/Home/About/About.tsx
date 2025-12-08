import Image from 'next/image'
import React from 'react'
import AboutProgress from './AboutProgress'

const About = () => {
  return (
    <div className='pt-16 pb-16 bg-white'>
        <div className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6'>
            {/* Image Section */}
            <div className='relative flex justify-center items-center '>
                <Image src="/images/a3.png" alt="about image" width={500} height={500} className='animate-spin [animation-duration:20s]' />
             <Image src={"/images/a4.png"} alt="alt" width={350} height={350} className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg md:ml-4 w-[200px] h-[200px] md:w-[350px] md:h-[350px] '  />
           
            </div>
            {/* Text Section */}
            <div>
                <h1 className='text-lg font-medium tracking-wide text-[#1F242C]'>About Our Company</h1>
                <h2 className='text-3xl md:text-5xl  font-bold mt-4  text-[#1F242C] ' >Innovative solutions for digital success</h2>
                <p className=' text-[#4b4b4b] ml-0 md:ml-12 md:mt-10 mt-5 text-sm md:text-base font-semibold'>We are a leading digital agency committed to delivering innovative solutions that drive success for our clients. With a team of experienced professionals, we specialize in web design, development, and digital marketing to help businesses thrive in the digital landscape.</p>
                {/* Progress content */}
                <AboutProgress/>
            </div>
            </div>
        
    </div>
  )
}

export default About