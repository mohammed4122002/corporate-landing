import { NAVLINKS } from '@/constant/conatant'
import Link from 'next/link'
import React from 'react'
import { CgClose, CgCloseO } from 'react-icons/cg'
type Props = {
  showNav: boolean;
  closeNavHandler: () => void;
}
const MobileNav = ({closeNavHandler , showNav}:Props) => {
  const navOpenStyles = showNav ? 'translate-x-0' : 'translate-x-[-100%]';
  return (
    <div className={`fixed inset-0 transform transition-all duration-500 z-1002 bg-black/60 opacity-70w-full h-screen ${navOpenStyles}`}>
        <div className='text-white top-0 fixed justify-center-safe flex flex-col hpfull transform transition-all duration-500 delay-300 w-[80%] sm:w-[60%] bg-[#9f7c4e] space-y-6 z-1050 h-full'>
            {NAVLINKS.map((link)=>(
                <Link key={link.id} href={link.url}   >
                  <p className='text-white w-fit text-[20px] ml-12 border-b-[1.5px] pb-1'>{link.lable}</p>
                </Link>
            ))}
           <CgClose onClick={closeNavHandler} className='absolute top-[0.7rem] right-[1.4rem] sm:h-8 sm:w-8 w-6 h-6'/>

        </div>
    </div>
  )
}

export default MobileNav