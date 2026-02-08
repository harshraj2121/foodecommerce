import React, { useContext, useEffect, useState } from 'react'
import {assets} from '../assets/frontend_assets/assets'
import { Link, Navigate, useNavigate } from "react-router-dom";
import { StoreContext } from '../context/StoreContext'
import axios from 'axios';


const Navbar = ({setactive}) => {

  const {cartItems,url, isAuth, setIsAuth} = useContext(StoreContext);
  const navigate = useNavigate();

  // useEffect(() => {
  // axios.get(`${url}/api/verify`, { withCredentials: true })
  //   .then(res => {
  //     if (res.data.success) setIsAuth(true);
  //   })
  //   .catch(() => setIsAuth(false));
  // }, []);

  // useEffect(() => {
  //   if (isAuth) {
  //     console.log("User is authenticated ✅");
  //   } else {
  //     console.log("User is not authenticated ❌");
  //   }
  // }, [isAuth]);


  const logoutFunction = async () => {
    axios.get(`${url}/api/user/logout`, { withCredentials: true })
    console.log("Logged out")
    setIsAuth(false);
  }


  
  return (
    <div className='flex items-center justify-between w-full h-20'>
        <Link to="/"><img src={assets.logo} alt="" /></Link>
        <div className='flex items-center justify-center gap-4 text-xl'>
            <a className='cursor-pointer' href="/">home</a>
            <a className='cursor-pointer' href="#explore">menu</a>
            <a className='cursor-pointer' href="#mobile-app">mobile-app</a>
            <a className='cursor-pointer' href="#contact-us">contact us</a>
        </div>
        <div className='flex items-center justify-center gap-4'>
            <img src={assets.search_icon} alt="" />
            <div className='relative'>
              <Link to="/cart"><img src={assets.basket_icon} alt="" /></Link>
              {Object.keys(cartItems).length > 0 ? <div className='h-3 w-3 bg-[#FF4C24] rounded-full absolute -top-2 -right-2'></div> : ""}
            </div>
            {isAuth ?
            <div className='flex items-center justify-center gap-1 relative group'>
              <img  src={assets.profile_icon
              } alt="" />
              <div className='absolute top-8 right-0 border-2 px-6 py-1 bg-amber-200 hidden group-hover:block'>
                <p onClick={()=>navigate("/myorders")} className='border-b-2 cursor-pointer'>Orders</p>
                <p onClick={logoutFunction} className='cursor-pointer'>Logout</p>
              </div>
            </div> :
            <button onClick={()=>setactive(true)} className='px-6 py-2 border-2 border-[#ff4c24] rounded-full hover:bg-[#fff4ff] transition-all duration-300 cursor-pointer'>Sign in</button>
            }
            
        </div>
    </div>
  )
}

export default Navbar