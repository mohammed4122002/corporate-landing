import React from 'react'
import Image from 'next/image'
const Hero = () => {
  return (
    <div className='w-full h-[80vh] bg-[#1f232c] flex justify-center flex-col  '>
        <div className='w-[80%] mx-auto grid grid-col-1 lg:grid-cols-2 gap-4 items-center '>
            {/* text Section */}
            <div>
                {/* title*/}
                <h1 className='text-4xl md:text-7xl font-bold text-white'>Crafting your digital story with passion</h1>
                  {/* Description */}
                <p className='text-white/80 ml-0 md:ml-12 md:mt-10 mt-5 text-sm md:text-base font-semibold'>We are a full-service digital agency dedicated to transforming your online presence. Our team of experts specializes in web design, development, and digital marketing to help your business thrive in the digital world.</p>
                {/* Button Section */}
                <button className='px-8 py-3 rounded-full mt-10 ml-0 md:ml-12 text-white font-semibold cursor-pointer hover:bg-[#9f7c4e] transition-all duration-300 outline-2  outline-gray-300 ' >Discover More</button>
            </div>
          {/* Image Section */}
          <div className='absolute top-0 right-43 hidden lg:block' >
 <Image src="/images/hero.png" alt="alt" width={650} height={650} />
          </div>
        </div>
    </div>
  )
}

export default Hero