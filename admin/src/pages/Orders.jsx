import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'
import { assets } from '../assets/admin_assets/assets'



const Orders = ({url}) => {
  const [orders, setOrders] = useState([])

  const fetchOrders = async() => {
    const response = await axios.get(url + "api/order/list")
    console.log(response.data);
    if (response.data.success) {
      setOrders(response.data.data)
      console.log(response.data.data);
    }
    else{
      toast.error("Error fetching orders")
    }
  }

  const statusHandler = async (event, orderId) => {
    const response = await axios.post(url + "api/order/status", {orderId, status: event.target.value})
    if (response.data.sucess) {
      await fetchOrders();
    }
  }

  useEffect(() => {
    fetchOrders();
  },[orders])
  return (
    <div className='mx-18 my-10'>
      <h3 className='text-xl font-semibold mb-4'>Order Page</h3>
      <div>
        {orders.map((order, index) => (
          <div key={index}>
            <img src={assets.parcel_icon} alt="" />
            <div>
              <p>{order.items.map((item, index)=>{
                if (index === order.items.length-1) {
                  return item.name + " * " + item.quantity
                }
                else {
                  return item.name + " * " + item.quantity + ", "
                }
              })}</p>
              <p>{order.address.firstName + order.address.lastName}</p>
              <div>
                <span>{order.address.street + ','}</span>
                <span>{order.address.city + ',' + order.address.state + ", " + order.address.country + ', ' + order.address.zipCode}</span>
              </div>
              <p>Phone: {order.address.phone}</p>
            </div>
            <p>Items: {order.items.length}</p>
            <p>Amount: ${order.amount}</p>
            <select onChange={(event) => statusHandler(event, order._id)} value={order.status}>
              <option value="Food Processing">Food Processing</option>
              <option value="Out For Delivery">Out For Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders