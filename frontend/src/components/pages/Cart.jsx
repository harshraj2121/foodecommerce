import React, { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import { Navigate, useNavigate } from 'react-router-dom'

const Cart = () => {

  const { cartItems, food_list, removeFromCart, getTotalAmount, url} = useContext(StoreContext)

  const navigate = useNavigate();

  return (
    <div className=''>
      <div className='w-full'>
        <div className='grid grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr] items-center gap-[10%]'>
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>ouantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item,index)=>{
          if(cartItems[item._id]>0){
            return (
              <>
                <div className='grid grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr] items-center gap-[10%] my-3'>
                  <img className='w-[50px]' src={url + "/images/" + item.image} alt="" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price*cartItems[item._id]}</p>
                  <p onClick={()=>removeFromCart(item._id)} ><i className="ri-close-line cursor-pointer text-2xl"></i></p>
                </div>
                <hr className='text-[#9c9c9c]' />
              </>
            )
          }
        })}
      </div>

      <div className='w-full h-[50vh] grid grid-cols-2 pt-16'>
        <div className=''>
          <h3 className='text-2xl font-semibold'>Cart Total</h3>
          <div className='w-full my-2 flex items-center justify-between pr-12 text-zinc-600'><span>Subtotal</span><span>${getTotalAmount()}</span></div><hr className='w-[95%]' />
          <div className='w-full my-2 flex items-center justify-between pr-12 text-zinc-600'><span>Delivery Fee</span><span>${20}</span></div><hr className='w-[95%]' />
          <div className='w-full my-2 flex items-center justify-between pr-12 text-zinc-600'><span className='font-bold'>Total</span><span>${getTotalAmount()+20}</span></div>
          <button onClick={()=>navigate("/placeorder")} className='px-9 py-3 font-semibold text-white bg-[#FF4C24] mt-5 rounded cursor-pointer'>Proceed To Checkout</button>
        </div>
        <div className='pl-[18vh] pt-[0vh]'>
          <p className='text-zinc-600 pb-2'>If you have a promo code. Enter it here.</p>
          <div className='w-full flex items-start justify-center'>
            <input type="text" placeholder='promo code' className='w-[70%] p-1.5 text-black bg-zinc-200'/>
            <button className='w-[30%] bg-black text-white p-1.5 font-semibold cursor-pointer'>Submit</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart