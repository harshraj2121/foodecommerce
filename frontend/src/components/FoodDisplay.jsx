import React, { useContext } from 'react'
import { StoreContext } from '../context/StoreContext'
import FoodItem from './FoodItem'

const FoodDisplay = ({category}) => {

    const {food_list} = useContext(StoreContext)

  return (
    <div>
        <h2 className='text-2xl font-semibold mt-6'>Top dishes near you</h2>
        <div className='mt-4 grid grid-cols-[repeat(auto-fill,_minmax(240px,_1fr))] gap-8'>
            {food_list.map((item, index)=>{
                if (category==="All" || category===item.category){
                    return  <FoodItem key={index} item={item} />
                }
            })}
        </div>
    </div>
  )
}

export default FoodDisplay