import React from 'react'
import { useContext } from 'react';
import { useState } from 'react'
import { StoreContext } from '../../context/StoreContext';
import { useEffect } from 'react';
import axios from 'axios';
import { assets } from '../../assets/frontend_assets/assets';

const MyOrders = () => {

    const [data, setData] = useState([]);
    const {url, isAuth} = useContext(StoreContext)

    const fetchOrders = async ()=> { 
        const response = await axios.post(url+"/api/order/userorders", {}, {withCredentials: true})
        setData(response.data.orders);
        console.log(response.data.orders)
    }

    useEffect(() => {
        if(isAuth) fetchOrders();
    },[isAuth])

  return (
    <div>
        <h2>My Orders</h2>
        <div className='my-12 mx-0 text-sm'>
            {data.map((order, index)=> {
                return (
                    <div className='grid grid-cols-[0.5fr_2fr_1fr_1fr_2fr_1fr] items-center my-4 p-4 border border-[#FF6347] rounded-lg' key={index}>
                        <img src={assets.parcel_icon} className='h-14' alt="" />
                        <p>{order.items.map((item, index)=> {
                            if (index === order.items.length - 1) return item.name + " x " + item.quantity;
                            else return item.name + " x " + item.quantity + ", ";
                        })}</p>
                        <p>${order.amount}.00</p>
                        <p>items: {order.items.length}</p>
                        <p><span>&#x25cf;</span> <b>{order.status}</b></p>
                        <button className='p-3 rounded bg-[#ffe1e1] text-md transition-all cursor-pointer duration-300 font-semibold text-zinc-800 hover:bg-[#FF6347] hover:text-white color-[#454545]'>Track Order</button>
                    </div>
                )
            })}
        </div>
    </div>
  )
}

export default MyOrders