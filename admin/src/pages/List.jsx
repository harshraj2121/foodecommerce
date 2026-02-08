import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const List = ({url}) => {

  const [list, setList] = useState([]);

  const fetchList = async () => {
    const response = await axios.get(`${url}api/food/list`);
    if (response.data.success) {
      setList(response.data.data)
    }
    else{
      toast.error("error");
    }
  }

  const removeFood = async(foodId) => {
     console.log(foodId);
     const response = await axios.post(`${url}/api/food/remove`,{id:foodId});
     await fetchList();
     if (response.data.success) {
      toast.success(response.data.message);
     }
     else{
      toast.error(response.data.message);
     }
  }

  useEffect(()=>{
    fetchList();
  },[])

  return (
    <div className='pl-[10vh] w-[72%] pt-[8vh] text-sm overflow-auto'>
      <p className='text-xl font-semibold mb-2.5'>All Food List</p>
      <div>
        <div className='grid grid-cols-[0.5fr_2fr_1fr_1fr_0.5fr] gap-4 items-center px-4 py-3 text-sm border-1 border-black bg-[#f9f9f9]'>
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item, index)=> {
          return (
            <div className='grid grid-cols-[0.5fr_2fr_1fr_1fr_0.5fr] gap-4 items-center px-4 py-3 text-sm border-1 border-black' key={index}>
              <img src={`http://localhost:3000/images/` + item.image} alt="" className='w-12'/>
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{item.price}</p>
              <p onClick={()=>removeFood(item._id)} className='cursor-pointer'>X</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default List