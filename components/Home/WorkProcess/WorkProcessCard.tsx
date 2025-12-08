import React from 'react'
type Props = {
    number?: string;
    title?: string;
    isExtraClass?: boolean;
}
const WorkProcessCard = ({number , title , isExtraClass =false}:Props) => {
  return (
    <div className={`flex  ${isExtraClass ? 'lg:border-r-2 lg:border-r-gray-300' : ''}  `}>
    <div className='text-[40px] md:text-[60px] lg:text-[80px]  font-bold mr-5 leading-none text-[#b69974] '>
        {number}
    </div>
    <div>
        <h1 className='text-[#252525] font-semibold text-xl'>{title}</h1>
    <p className='lg:w-[90%] mt-3 leading-8 font-medium text-gray-700 '>
        ished fact that a reader will be distrol acted bioiiy desig the.ished fact that a reader will be distrol.
    </p>
    </div>
    </div>
  )
}

export default WorkProcessCard