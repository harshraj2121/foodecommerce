import React from 'react'

const Header = () => {
  return (
    <div className="w-full h-[32vw] bg-amber-200 bg-[url('header_img.png')] text-white bg-cover rounded-xl flex items-start justify-end flex-col pl-24 pb-12">
        <div className='text-white flex items-start justify-end flex-col gap-4 w-[50%]'>
          <h2 className='text-6xl font-semibold mb-4'>Order Your <br /> favourite Food Here</h2>
          <p className='text-sm'>Choose form a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to saitsfy your cravings and elavate your dining experience, one meal at a time.</p>
          <button className='px-8 py-4 cursor-pointer bg-white rounded-full text-black text-sm'>View Menu</button>
        </div>
    </div>
  )
}

export default Header