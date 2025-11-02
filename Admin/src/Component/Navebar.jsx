import React from 'react'
import { assets } from '../assets/assets.js'

const Navebar = () => {

//     const urlParams = new URLSearchParams(window.location.search);
//     const token = urlParams.get('token');
  
//   if (token) {
//       console.log("Received token:", token);
//       sessionStorage.setItem('token', token);
//   }

    const handleLogout=()=>{
        window.location.href = "http://localhost:5173";
    }
    return (
        <>
            <div className="navbar bg-base-100">
                <div className="flex-1">
                    <div className='md:h-16 md:w-32 h-12 w-24'>
                        <img src={assets.logo} alt="logo" className='h-full w-full object-fill rounded-md' />
                    </div>
                </div>
                <div className="flex-none">
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                            <div className="w-10 rounded-full">
                                <img
                                    alt="Tailwind CSS Navbar component"
                                    src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                            </div>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                            <li onClick={handleLogout}><a>Logout</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navebar
