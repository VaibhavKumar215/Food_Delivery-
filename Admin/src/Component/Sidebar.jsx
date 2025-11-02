import React from 'react'
import { assets } from '../assets/assets.js'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {

  const sidebarClass='flex items-center gap-3 border-2 border-solid border-r-0 py-1 px-3 cursor-pointer  rounded-r-none rounded-lg'
  return (
    <>
      <div className='w-1/6 min-h-screen border-r-2 border-solid border-slate-300'>
        <div className='pt-12 pl-[20%] flex flex-col gap-5'>
          
          <NavLink to="/" className={({isActive})=>`${sidebarClass}
          ${isActive ? 'bg-orange-100 border-2 border-orange-400':''}`}>
            <img src={assets.plus} alt="" />
            <p className='sm:inline-block hidden font-medium'>Add Items</p>
          </NavLink>

          <NavLink to="/list" className={({isActive})=>`${sidebarClass}
          ${isActive ? 'bg-orange-100 border-2 border-orange-400':''}`}>
            <img src={assets.list} alt="" />
            <p className='sm:inline-block hidden font-medium'>List Items</p>
          </NavLink>

          <NavLink to="/order" className={({isActive})=>`${sidebarClass}
          ${isActive ? 'bg-orange-100 border-2 border-orange-400':''}`}>
            <img src={assets.order} alt="" />
            <p  className='sm:inline-block hidden font-medium'>Orders</p>
          </NavLink>
        </div>
      </div>  
    </>
  )
}

export default Sidebar
