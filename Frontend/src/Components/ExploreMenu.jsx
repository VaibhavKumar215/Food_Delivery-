import React from 'react'
import { menu_List } from '../assets/assets.js'

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <>
      <div id="explore-menu" className='flex flex-col gap-4' >
        <h1 className='font-bold text-xl'>Explore our Menu</h1>
        <p className='flex flex-wrap '>
          Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your craving and elevate your dining experience, one delicious meal at a time.
        </p>
        
        <div className='flex justify-between align-middle gap-4 text-center overflow-x-auto no-scrollbar  '>
          {menu_List.map((item, index) => (
            <div 
              key={index} 
              onClick={() => setCategory(prev => (prev === item.menu_name ? "All" : item.menu_name))} 
              className='flex flex-col items-center cursor-pointer p-2'
            >
              <div className={`h-24 w-24 rounded-full overflow-hidden transition-transform duration-300 ${category === item.menu_name ? "scale-105 outline outline-4 outline-orange-500" : ""}`}>
                <img 
                  src={item.menu_img} 
                  alt={item.menu_name}
                  className={`h-full w-full object-cover  `}
                  loading='lazy'
                />
              </div>
              <p className={`font-medium mt-3 ${category === item.menu_name ? " text-amber-400 text-lg" : ""}`}>{item.menu_name}</p>
            </div>
          ))}
        </div>
        <hr className='my-4 h-[2px] bg-slate-300 border-none'/>
      </div>
    </>
  );
}

export default ExploreMenu;
