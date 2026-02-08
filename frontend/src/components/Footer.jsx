import React from 'react'
import { assets } from "../assets/frontend_assets/assets";

const Footer = () => {
  return (
    <div id='contact-us' className='w-full h-[58vh] bg-zinc-800 text-white'>
    <div className=' h-[50vh] grid grid-cols-[2fr_1fr_1fr]'>
      <div className='h-full p-18'>
        <img className='' src={assets.logo} alt="" />
        <p className='mt-6 text-sm'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quo tenetur ratione non qui voluptates adipisci fuga nemo tempora quam nisi! Eum dolorum voluptates unde laboriosam quasi quibusdam, dignissimos cumque excepturi.</p>
        <div className='mt-6 flex items-center justify-start gap-3'>
          <img src={assets.facebook_icon} alt="" />
          <img src={assets.twitter_icon} alt="" />
          <img src={assets.linkedin_icon} alt="" />
        </div>
      </div>
      <div className='h-full p-18 flex items-start justify-start flex-col'>
        <h3 className='text-xl font-black tracking-wider mb-4'>COMPANY</h3>
        <a className='mt-1' href="/">Home</a>
        <a className='mt-1' href="">About Us</a>
        <a className='mt-1' href="">Delivery</a>
        <a className='mt-1' href="">Privacy Policy</a>
      </div>
      <div className='h-full p-18  flex justify-start items-start flex-col'>
        <h3 className='text-xl font-black tracking-wider mb-4'>Get In Touch</h3>
        <span className='mt-1'>+91 898 739 5978</span>
        <span className='mt-1'>musketeer.dev@gmail.com</span>
      </div>
    </div>
    <hr className='max-w-screen-xl mx-auto text-white' />
    <p className='text-center pt-6 text-sm'>Copright 2025 Tomato.com - All rights Reserved</p>
    </div>
  ) 
}

export default Footer