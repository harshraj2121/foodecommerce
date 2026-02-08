import React, { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {

  const { getTotalAmount, isAuth, food_list, cartItems, url } = useContext(StoreContext)
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  })

  const OnChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData({...data, [name]: value})
  }

  const placeOrder = async () => {
    event.preventDefault();
    let orderItems = [];
    food_list.map((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    })
    console.log(orderItems);

    let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalAmount() + 20,
    }

    console.log(orderData)

    let response = await axios.post(url + "/api/order/placeorder", orderData, { withCredentials: true });
    if (response.data.success) {
      const {session_url} = response.data;
      window.location.replace(session_url);
    }
    else {
      alert("Order placement failed. Please try again.");
    }
  }

  const navigate = useNavigate();
  useEffect(()=> {
    if(!isAuth) {
      navigate("/cart")
    }
    else if (getTotalAmount() === 0) {
      navigate("/cart")
    }

  },[isAuth])

  return (
    <div className='h-[80vh] w-full grid grid-cols-2'>
      <div className='pr-[15%]'>
        <h1 className='mt-[12vh] text-3xl tracking-wide font-bold'>Delivery Information</h1>
        <form onSubmit={placeOrder} action="" className='mt-10 flex flex-col gap-3'>
          <div className='grid grid-cols-2 gap-3'>
            <input required
              name='firstName'
              onChange={OnChangeHandler}
              value={data.firstName}
              className='w-full outline-1 p-2'
              type="text"
              placeholder='First Name'
            />
            <input required
              name='lastName'
              onChange={OnChangeHandler}
              value={data.lastName}
              className='w-full outline-1 p-2'
              type="text"
              placeholder='Last Name'
            />
          </div>
          <input required
            name='email'
            onChange={OnChangeHandler}
            value={data.email}
            className='w-full outline-1 p-2'
            type="text"
            placeholder='Email address'
          />
          <input required
            name='street'
            onChange={OnChangeHandler}
            value={data.street}
            className='w-full outline-1 p-2'
            type="text"
            placeholder='Street'
          />
          <div className='grid grid-cols-2 gap-3'>
            <input required
              name='city'
              onChange={OnChangeHandler}
              value={data.city}
              className='w-full outline-1 p-2'
              type="text"
              placeholder='City'
            />
            <input required
              name='state'
              onChange={OnChangeHandler}
              value={data.state}
              className='w-full outline-1 p-2'
              type="text"
              placeholder='State'
            />
            <input required
              name='zipCode'
              onChange={OnChangeHandler}
              value={data.zipCode}
              className='w-full outline-1 p-2'
              type="text"
              placeholder='Zip Code'
            />
            <input required
              name='country'
              onChange={OnChangeHandler}
              value={data.country}
              className='w-full outline-1 p-2'
              type="text"
              placeholder='Country'
            />
          </div>
          <input required
            className='w-full outline-1 p-2'
            type="text"
            placeholder='Phone'
          />
    
          <button
            type='submit'
            className='px-9 py-3 font-semibold text-white bg-[#FF4C24] mt-5 rounded cursor-pointer'>Proceed To Payment</button>
        </form>
      </div>
    
      <div className='pl-[15%]'>
        <h1 className='mt-[12vh] text-3xl tracking-wide font-bold'>Cart Tools</h1>
        <div className='mt-4'>
          <div className='w-full my-2 flex items-center justify-between pr-12 text-zinc-600'>
            <span>Subtotal</span>
            <span>${getTotalAmount()}</span>
          </div>
          <hr className='w-[95%]' />
    
          <div className='w-full my-2 flex items-center justify-between pr-12 text-zinc-600'>
            <span>Delivery Fee</span>
            <span>${20}</span>
          </div>
          <hr className='w-[95%]' />
    
          <div className='w-full my-2 flex items-center justify-between pr-12 text-zinc-600'>
            <span className='font-bold'>Total</span>
            <span>${getTotalAmount() + 20}</span>
          </div>
        </div>
      </div>
    </div>

  )
}

export default PlaceOrder