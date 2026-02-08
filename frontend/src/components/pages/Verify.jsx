import React from 'react'
import { useContext } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext';
import Slab from "react-loading-indicators/Slab";
import axios from 'axios';
import { use } from 'react';


const Verify = () => {

    const [searchParams, setSearchParams] = useSearchParams();
    const success = searchParams.get("success");
    const orderId = searchParams.get("orderId");
    const {url} = useContext(StoreContext);
    const navigate = useNavigate();

    const verifyPayment = async () => {
        const response = await axios.get(url + "/api/order/verify", success, orderId, { withCredentials: true });
        if (response.data.success) {
            navigate("/myorders")
        }
        else{
            navigate("/")
        }

        // useEffect(() => {
        //     verifyPayment();
        // })
  return (
    <div>
        <Slab color="#32cd32" size="medium" text="" textColor="" />
    </div>
  )
}}

export default Verify