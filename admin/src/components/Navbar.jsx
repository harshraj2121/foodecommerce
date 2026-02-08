import React from 'react'
import { assets } from '../assets/admin_assets/assets'

const Navbar = () => {
  return (
    <div className='max-w-[90%] mx-auto h-[12%] flex items-center justify-between'>
        <img className='h-[8vh]' src={assets.logo} alt="" />
        <img className='h-[6vh]' src={assets.profile_image} alt="" />
    </div>
  )
}

export default Navbar