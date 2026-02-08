import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from "react-router-dom";
import Home from './components/pages/Home';
import Cart from './components/pages/Cart';
import PlaceOrder from './components/pages/PlaceOrder';
import Footer from './components/Footer'
import Signin from './components/Signin';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { useContext } from 'react';
import { StoreContext } from './context/StoreContext';
import Verify from './components/pages/verify';
import MyOrders from './components/pages/myOrders';

const App = () => {

  const [regActive, setRegActive] = useState(false)
  const [isUser, setIsUser] = useState(false);

  const {url, IsAuth, setIsAuth} = useContext(StoreContext)

    useEffect(() => {
    axios.get(`${url}/api/verify`, { withCredentials: true })
      .then(res => {
        if (res.data.success) setIsAuth(true);
      })
      .catch(() => setIsAuth(false));
    }, []);

  useEffect(()=>{
    if (regActive) {
      document.body.style.overflow = 'hidden'; // freeze scroll
    } else {
      document.body.style.overflow = 'auto'; // restore scroll
    }
  },[regActive])

  return (

    <>
      <ToastContainer />
      <div className={`w-full h-screen z-10 flex bg-zinc-700/40 backdrop-sepia items-center justify-center  ${regActive? "block" : "hidden"} absolute`}>
        <Signin active={regActive} setactive={setRegActive} isUser={isUser} setIsUser={setIsUser} />
      </div>
      <div className='max-w-[80%] mx-auto relative'>
        <Navbar setactive={setRegActive} />
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/cart' element={<Cart />}/>
          <Route path='/placeorder' element={<PlaceOrder />}/>
          <Route path='/verify' element={<Verify />}/>
          <Route path='/myorders' element={<MyOrders />}/>
        </Routes>
      </div>
      <div>
        <Footer />
      </div>
    </>

  )
}

export default App