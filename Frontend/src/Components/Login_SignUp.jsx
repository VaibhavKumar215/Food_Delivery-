import React, { useState,useEffect, useContext } from 'react';
import { StoreContext } from '../Context/StoreContext';
import axios from 'axios'

const Login_SignUp = () => {

    const {url,setToken} = useContext(StoreContext)
    const [currentState, setCurrentState] = useState("signup")

    const [data, setData] = useState({
        name:"",
        email:"",
        password:"",
    })
    
    const onchangeHandler = (event)=>{
        const name = event.target.name;
        const value = event.target.value;

        setData(data=>({...data,[name]:value}))
    }

    const onLogin = async(event)=>{
        event.preventDefault()
        let newUrl = url 
        if(currentState === 'signup'){
            newUrl += "/api/user/register"
        }
        else{
            newUrl +="/api/user/login"
        }

        const res = await axios.post(newUrl,data)
        if(res.data.success){
            alert(res.data.message)

            if (res.data.isAdmin) {
                window.location.href = `http://localhost:5174`;
            } else {
                setToken(res.data.token)
                sessionStorage.setItem("token",res.data.token)
                window.location.href = "http://localhost:5173";
            }
        }
        else{
            // console.log(res.data.message);
            alert(res.data.message)
        }
    }

    const handleStateChange = (newState)=>{
        setCurrentState(newState)
        setData({
            name:"",
            email:"",
            password:"",
        })
    }
    
    return (
        <dialog id="my_modal_signUp" className="modal">
            <div className="modal-box dark:bg-transparent dark:backdrop-blur-xl md:text-base text-xs">
                <form method="dialog" onSubmit={onLogin}>
                    <button
                        className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 outline-none text-white"
                        onClick={() => document.getElementById('my_modal_signUp').close()}
                    >
                        ✕
                    </button>
                    <div className='space-y-5'>
                        <h3 className="font-extrabold text-2xl dark:text-teal-500">{currentState === "signup" ? 'SignUp' : 'Login'}</h3>

                        {/* Name */}
                        <div className='text-lg'>
                            {currentState === "signup" ?
                                <><label htmlFor="signUpname" className='text-amber-100'>Name</label>
                                    <input type="text" onChange={onchangeHandler} id="signUpname" name="name" value={data.value} required className='w-full border-2 px-2 py-1 mt-2 outline-none dark:text-black' placeholder='Enter your name' /></>
                                : <></>
                            }
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="signUpemail" className='text-amber-100'>Email</label>
                            <input type="email" onChange={onchangeHandler} id="signUpemail" name="email" value={data.email} required className='w-full border-2 px-2 py-1 mt-2 outline-none dark:text-black' placeholder='Enter your email' />
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="signUp_password" className='text-amber-100'>Password</label>
                            <input type="password" onChange={onchangeHandler} id='signUp_password' name="password" value={data.password} required className='w-full border-2 px-2 py-1 mt-2 outline-none dark:text-black' placeholder='Enter your password' />
                        </div>

                        <div className='flex justify-around items-center md:text-lg pt-5'>
                            {currentState === 'signup' ?
                                <>
                                    <button type="submit" className='bg-red-500 px-3 py-1 text-white rounded-md mr-5 hover:bg-red-600'>SignUp</button>
                                    <p className='font-semibold text-red-500'>Already have an account?{" "}
                                        <span className='text-blue-500 underline cursor-pointer' onClick={() => handleStateChange("login")}>Login</span>
                                    </p>
                                </>

                                : <>
                                    <button type="submit" className="bg-red-500 px-3 py-1 text-white rounded-md mr-5 hover:bg-red-600">
                                        Login
                                    </button>
                                    <div className='flex items-center gap-2'> <p className='text-blue-700 underline font-semibold'>Create an new Account ?</p>
                                    <p onClick={() => handleStateChange("signup")}className='text-white cursor-pointer'>Click here</p></div>
                                
                                </>
                            }
                        </div>
                    </div>
                </form>
            </div>
        </dialog>
    );
};

export default Login_SignUp;
