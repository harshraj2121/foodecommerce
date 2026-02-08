import React, { useContext, useState } from 'react'
import { assets } from "../assets/frontend_assets/assets";
import { StoreContext } from '../context/StoreContext';

const FoodItem = ({ item}) => {

    const {_id, name, image, price, description, category} = item

    const {cartItems, addToCart, removeFromCart, url} = useContext(StoreContext);

  return (
    <div className='w-full m-auto rounded shadow'>
        <div className='relative'>
          <img className='w-full rounded-md object-cover' src={url + "/images/" + image} alt="" />
          <div className='h-10 flex items-center justify-end gap-2 mr-3 mb-2 p-[1px] absolute bottom-0 right-0 bg-white rounded-full'>
            <img className={`h-full w-full ${cartItems[_id] > 0 ? "block" : "hidden"}`} onClick={()=> removeFromCart(_id) } src={assets.remove_icon_red} alt="" />
            <p className={`${cartItems[_id] > 0 ? "block" : "hidden"}`}>{cartItems[_id]}</p>
            <img className={`h-full w-full`} onClick={()=>addToCart(_id)} src={cartItems[_id] > 0 ? assets.add_icon_green : assets.add_icon_white} alt="" />
          </div>
        </div>
        <div className='p-3'>
          <div className='flex items-center justify-between'>
            <p className='text-lg font-semibold'>{name}</p>
            <img src={assets.rating_starts} alt="" />
          </div>
          <p className='mt-2 text-[#676767] text-sm'>{description}</p>
          <p className='text-[#FF4C24] text-xl font-semibold'>${price}</p>
        </div>
    </div>
  )
}

export default FoodItem