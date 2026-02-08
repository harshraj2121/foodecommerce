import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

const mobileapp = () => {
  return (
    <div id='mobile-app' className='w-full h-[50vh] flex flex-col items-center justify-center gap-14 my-18'>
      <h2 className='text-6xl font-semibold capitalize text-center'>For Better experience download <br /> tomato app</h2>
      <div className='h-1/5 w-full flex items-center justify-center gap-8'>
        <img className='h-full hover:scale-105 duration-300 cursor-pointer' src={assets.play_store} alt="" />
        <img className='h-full hover:scale-105 duration-300 cursor-pointer' src={assets.app_store} alt="" />
      </div>
    </div>
  )
}

export default mobileapp