import { useState } from 'react'
import { assets } from "../assets/admin_assets/assets";
import axios from 'axios';
import { toast } from 'react-toastify';

const Add = ({url}) => {

  const [image, setImage] = useState(false)
  const [data, setData] = useState({
    name: "",
    description: "",
    category: "salad",
    price: "",
  })

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData(data => ({...data,[name]: value}));
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("image", image);
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("category", data.category);
    formData.append("price", data.price);

    try {
      const response = await axios.post(`${url}api/food/add`, formData);
      console.log(response.data);
      if (response.data.success) {
        setData({
          name: "",
          description: "",
          category: "salad",
          price: "",
        });
        setImage(false);
        toast.success(response.data.message)
      }
    } catch (error) {
      toast.error(response.data.message)
    }
  }



  return (
    <div className='pl-[10vh] w-[72%] pt-[8vh] text-sm'>
      <form action="" onSubmit={onSubmitHandler}>
        <div>
          <p>Upload Image</p>
          <label htmlFor='image'>
            <img  className='mt-2 h-24 w-40 border-1 border-zinc-600 ' src={image? URL.createObjectURL(image) : assets.upload_area} alt="" />
          </label>
          <input onChange={(e)=> setImage(e.target.files[0])} className='p-2 w-full outline-1' id='image' type="file" hidden required />
        </div>
        <p className='mt-5'>Product Name</p>
        <input onChange={onChangeHandler} value={data.name} name='name' className='p-2 w-full outline-1 mt-2' type="text" placeholder='Type Here'/>
        <p className='mt-5'>Product Description</p>
        <textarea onChange={onChangeHandler} value={data.description} name='description' className='w-full h-24 outline-1 mt-2' type="text" placeholder='Write Your Content here' />

        <div className='grid grid-cols-2 gap-3 mt-5'>
          <p>Product Category</p>
          <p>Product Price</p>
          <select onChange={onChangeHandler} name="category" className='outline-1 w-[80%]'>
            <option value="salad">Salad</option>
            <option value="rolls">Rolls</option>
            <option value="deserts">Deserts</option>
            <option value="sandwich">Sandwich</option>
            <option value="cake">Cake</option>
            <option value="pureveg">Pure Veg</option>
            <option value="pasta">Pasta</option>
            <option value="noodles">Noodles</option>
          </select>
          <input onChange={onChangeHandler} value={data.price} name='price' className='p-2 w-[80%] outline-1' type="number" placeholder='Type Price'/>
        </div>
        <button className='p-2.5 bg-black text-white w-[39%] mt-5 font-semibold cursor-pointer'>ADD</button>
      </form>
    </div>
  )
}

export default Add