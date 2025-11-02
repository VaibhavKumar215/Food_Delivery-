import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <>
      <div className='text-slate-200 bg-slate-800 flex flex-col items-center gap-5 py-5 px-[8vw] pt-20' id="footer">
        <div className=''>
          <div>
            <img src={assets.logo} alt="" className='w-24'/>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum non tenetur quidem totam eaque officia! Id rem voluptas inventore nobis veritatis commodi, nostrum possimus expedita recusandae, iure architecto cumque maiores eos cum fugiat fuga nisi asperiores libero rerum, vitae dignissimos magni perferendis? Cumque perspiciatis numquam tenetur eaque soluta asperiores reprehenderit?</p>
            <div>
              <img src={assets.FaceBook} alt="" className='w-10'/>
              <img src={assets.Twitter} alt="" className='w-10 rounded-full border-2 border-slate-200'/>
              <img src={assets.Linkedin} alt="" className='w-10'/>
            </div>
          </div>

          <div className=''>
            <h2>COMPANY</h2>
            <ul>
              <li>Home</li>
              <li>About us</li>
              <li>Delivery</li>
              <li>Privacy policy</li>
            </ul>
          </div>
          <div className=''>
            <h2>GET IN TOUCH</h2>
            <uL>
              <li>+1-212-456-7898</li>
              <li>conatact@FastFood.com</li>
              <li></li>
            </uL>
          </div>
        </div>
        <hr />
        <p className=''>
          Copyright 2024 &copy; FastFood.com - All Right Reserved
        </p>
      </div>
    </>
  )
}

export default Footer
