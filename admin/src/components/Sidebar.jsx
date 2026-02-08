import React from 'react'
import { assets } from "../assets/admin_assets/assets";
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className='w-[18%] h-full border-r-2'>
        <div className='pt-16 pl-[20%] flex flex-col gap-8'>
            <NavLink to={'/add'} className={({isActive})=>`${isActive? 'bg-orange-100 outline-[#FF4C24]': 'bg-white'} flex items-center gap-3 cursor-pointer rounded-l border border-[#a0a0a0] border-r-0 px-[8px] py-[10px]`}><img src={assets.add_icon} alt="" /><span>Add Items</span></NavLink>
            <NavLink to={'/list'} className={({isActive})=>`${isActive? 'bg-orange-100 outline-[#FF4C24]': 'bg-white'} flex items-center gap-3 cursor-pointer rounded-l border border-[#a0a0a0] border-r-0 px-[8px] py-[10px]`}><img src={assets.order_icon} alt="" /><span>List Items</span></NavLink>
            <NavLink to={'orders'} className={({isActive})=>`${isActive? 'bg-orange-100 outline-[#FF4C24]': 'bg-white'} flex items-center gap-3 cursor-pointer rounded-l border border-[#a0a0a0] border-r-0 px-[8px] py-[10px]`}><img src={assets.order_icon} alt="" /><span>Orders</span></NavLink>
        </div>
    </div>
  )
}

export default Sidebar