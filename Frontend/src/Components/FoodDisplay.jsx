import React, { useState } from 'react';
import { useStorage } from '../Context/StoreContext';
import { assets } from '../assets/assets.js';

const FoodDisplay = ({ category }) => {
  const { food_List, cartItems, addToCart, reduceQuantity,url } = useStorage();
  return (
    <div className='mt-8'>
      <h2 className='text-2xl font-bold text-slate-600'>Top Dishes near you</h2>
      <div className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 grid-cols-1 mt-8 gap-12 gap-y-14'>
        {food_List.map((item) => {
          if (category === 'All' || category === item.category) {
            return (
              <div key={item._id} className='rounded-lg shadow-lg overflow-hidden hover:scale-105 hover:bg-orange-100 animate-fadeIn duration-500 cursor-pointer relative'>
                <div className='h-44 relative'>
                  <img src={url+"/images/"+item.image} alt={item.name} className='h-full w-full object-cover' />
                  
                  {!cartItems[item._id] ? (
                    <img 
                      onClick={() => addToCart(item._id)} 
                      src={assets.plus} 
                      alt="Add to cart" 
                      className='p-1 absolute bottom-2 right-2 bg-white rounded-full' 
                    />
                  ) : (
                    <div className='flex p-1 gap-2 absolute bottom-1 right-1 bg-white rounded-2xl'>
                      <img 
                        onClick={() => reduceQuantity(item._id)} 
                        src={assets.minus_circle} 
                        alt="Remove one" 
                      />
                      <p className='font-semibold'>{cartItems[item._id]}</p>
                      <img 
                        onClick={() => addToCart(item._id)} 
                        src={assets.plus_circle} 
                        alt="Add one" 
                      />
                    </div>
                  )}
                </div>
                <div className='p-2 space-y-2'>
                  <div className='flex justify-between'>
                    <p className='font-semibold text-lg'>{item.name}</p>
                    <img src={assets.star_rating} alt="Star Rating" className='h-4 mt-2' />
                  </div>
                  <p className='pb-8 text-slate-500'>{item.description}</p>
                  <p className='absolute font-semibold bottom-0 pb-2 text-orange-600'>&#x20B9; {item.price}</p>
                </div>
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
