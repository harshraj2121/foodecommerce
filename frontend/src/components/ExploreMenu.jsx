import React from 'react'
import { menu_list } from "../assets/frontend_assets/assets";

const ExploreMenu = ({category, setcategory}) => {
  return (
    <div className='mt-8'>
        <h1 className='text-3xl font-semibold' id='explore'>Explore our menu</h1>
        <p className='text-sm max-w-3/5 mt-8'>Choose form a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to saitsfy your cravings and elavate your dining experience, one meal at a time.</p>
        <div className='flex items-center justify-center gap-5 my-8 h-42'>
            {menu_list.map(( item, index )=>{
                return (
                    <div key={index} onClick={()=>setcategory(prev => prev === item.menu_name ? "All" : item.menu_name)} className='flex w-full items-center justify-center gap-2 flex-col'>
                        <img className={`${category === item.menu_name ? "border-4" : "border-none"} border-[#FF4C24] h-full w-full rounded-full`} src={item.menu_image} alt="" />
                        <p>{item.menu_name}</p>
                    </div>
                )
            })}
        </div>
        <hr />
    </div>
  )
}

export default ExploreMenu