"use client"
import React from 'react'
import Nav from './Nav'
import MobileNav from './MobileNav'
import { useState } from 'react'
const NavContainer = () => {
  const[showNav , setShowNav] = useState(false);
  const openNavHandler = ()=>{
    setShowNav(true);
  }
  const closeNavHandler = ()=>{
    setShowNav(false);
  }
  return (
    <div>
        <Nav openNavHandler={openNavHandler}  />
        <MobileNav showNav={showNav} closeNavHandler={closeNavHandler} />
    </div>
  )
}

export default NavContainer