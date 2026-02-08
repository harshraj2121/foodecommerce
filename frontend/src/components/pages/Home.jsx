import React, { useState } from 'react'
import Header from '../Header'
import ExploreMenu from '../ExploreMenu';
import FoodDisplay from '../FoodDisplay';
import MobileApp from '../mobileapp.jsx';

const Home = () => {

  const [category, setcategory] = useState("All");
  
  return (
    <div className='w-full max-h-fit'>
        <Header />
        <ExploreMenu category={category} setcategory={setcategory} />
        <FoodDisplay category={category} />
        <MobileApp />
    </div>
  )
}

export default Home