import React, { useState,useEffect } from 'react'
import Login_SignUp from './Login_SignUp'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets.js'
import { useStorage } from '../Context/StoreContext'

const Navbar = () => {

    const {cartItems,token,setToken} = useStorage()

    // const [totalItems, setTotalItems] = useState(0)

    // useEffect(() => {
    //     setTotalItems( Object.keys(cartItems).length)
    // }, [cartItems])

    const totalItems = Object.keys(cartItems || {}).length;

    

    const [active, setActive] = useState("home")
    const [sticky, setSticky] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 0);
        };

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const navigate = useNavigate();

    const logout = () =>{
        sessionStorage.removeItem("token")
        setToken("")
        navigate("/")
    }
    
    const content = (
        <>
            <li onClick={()=>setActive("home")} className={active === "home" ? "border-b-2 border-blue-500" : ''}><Link to='/'>Home</Link></li>
            <li onClick={()=>setActive("menu")} className={active === "menu" ? "border-b-2 border-blue-500" : ''}><a href='#explore-menu'>Menu</a></li>
            <li onClick={()=>setActive("mobile-app")}className={active === "mobile-app" ? "border-b-2 border-blue-500" : ''}><a href='#mobile-app'>Mobile-app</a></li>
            <li onClick={()=>setActive("contact us")}className={active === "contact us" ? "border-b-2 border-blue-500" : ''}><a href='#footer'>Contact us</a></li>
        </>
    )
    return (
        <>
            <div className= {`${sticky ? "sticky top-0 shadow-md bg-slate-300 duration-300 translate-all ease-in-out z-10" : "bg-slate-50"}`}>
                
                <div className="navbar">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h8m-8 6h16" />
                                </svg>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                                {content}
                            </ul>
                        </div>
                        <Link to='/'>
                            <div className='md:h-16 md:w-32 h-12 w-24'>
                                <img src={assets.logo} alt="logo" className='h-full w-full object-fill rounded-md'/>
                            </div>
                        </Link>

                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1 text-slate-600 font-semibold">
                            {content}
                        </ul>
                    </div>

                    {/* Search ,cart and profile */}
                    <div className="navbar-end gap-x-2">
                        <div className="hidden md:block bg-white rounded-lg">
                            <div className="px-3 py-1 flex items-center gap-2 border rounded-lg" >
                                <input type="text" className="grow outline-none border-none" placeholder="Search" list="bookSearch" />
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4 opacity-70 cursor-pointer text-black">
                                    <path fillRule="evenodd" d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                        <Link to='/Cart' className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                                <div className="indicator">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    <span className="badge badge-sm indicator-item">{totalItems}</span>
                                </div>
                            </div>
                        </Link>
                        {!token?
                        <>
                            <button className='px-2 py-1 rounded-lg cursor-pointer font-semibold bg-red-400 text-white hover:bg-red-500' onClick={()=>document.getElementById('my_modal_signUp').showModal()}>Sign In</button>
                            <Login_SignUp/>
                        </>
                        :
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
                                <li className='hover:text-blue-600 hover:font-semibold'><Link to="/Myorder">Order</Link></li>
                                <li onClick={logout} className='hover:text-blue-600 hover:font-semibold'>Logout</li>
                            </ul>
                        </div> }
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar
