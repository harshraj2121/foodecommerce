import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
import { StoreContext } from '../context/StoreContext';


const Signin = ({active, setactive, isUser, setIsUser}) => {

  const {isAuth, setIsAuth} = useContext(StoreContext);

  const [data, setData] = useState({
    name:"",
    email:"",
    password:""
  })

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData({...data, [name]:value})
  }

  const onLogin = async (event) => {
    event.preventDefault();
    let newUrl = "http://localhost:3000";
    newUrl = newUrl + (isUser ? "/api/user/login" : "/api/user/register");

    const response = await axios.post( newUrl, data , {withCredentials:true} );
    console.log(response.data);
    setactive(false);
    if (response.data.success) setIsAuth(true);
    toast.success(response.data.message);
  }

  useEffect(() => {
  },[isAuth])
  
  return (
        <div className='w-[50vh] rounded bg-white p-6'>
            <div className='flex items-center justify-between'>
                <h3 className='text-2xl font-bold'>{isUser ? "Log In" : "Sign Up"}</h3>
                <i onClick={()=>setactive(false)} className="ri-close-line cursor-pointer text-2xl"></i>
            </div>
            {!isUser ?
              <form onSubmit={onLogin} className='flex flex-col items-start justify-center gap-4' action="">
                <input name='name' onChange={onChangeHandler} value={data.name} className='w-full p-2 outline-1 outline-zinc-500 rounded mt-6' type="text" placeholder='Your name' />
                <input name='email' onChange={onChangeHandler} value={data.email} className='w-full p-2 outline-1 outline-zinc-500 rounded' type="email" placeholder='Your email' />
                <input name='password' onChange={onChangeHandler} value={data.password} className='w-full p-2 outline-1 outline-zinc-500 rounded' type="password" placeholder='Password' />
                <input className='w-full p-2 outline-zinc-500 text-white text-semibold rounded bg-[#FF4C24]' type="submit" value={"Create Account"} />
              </form>
            : <form onSubmit={onLogin} className='flex flex-col items-start justify-center gap-4' action="">
                <input name='email' onChange={onChangeHandler} value={data.email} className='w-full p-2 outline-1 outline-zinc-500 rounded mt-6' type="email" placeholder='Your email' />
                <input name='password' onChange={onChangeHandler} value={data.password} className='w-full p-2 outline-1 outline-zinc-500 rounded' type="password" placeholder='Password' />
                <input className='w-full p-2 outline-zinc-500 text-white text-semibold rounded bg-[#FF4C24]' type="submit" value={"Log In"} />
              </form>}

            {isUser ? <p>New On Tomato? <span onClick={()=>setIsUser(false)} className='text-[#FF4C24] cursor-pointer'>Register User</span></p> 
            : <p>Already an user? <span onClick={()=>setIsUser(true)} className='text-[#FF4C24] cursor-pointer'>Log In</span></p>}
        </div>
  )
}

export default Signin