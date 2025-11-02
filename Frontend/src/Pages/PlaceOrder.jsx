import React, { useState,useEffect } from 'react'
import { useStorage } from '../Context/StoreContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {

  const navigate = useNavigate()
  const {getTotalCartAmount,token,food_List,cartItems,url} = useStorage()
  const [data,setData] =useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"",
    city:"",
    state:"",
    zipcode:"",
    country:"",
    phone:""
  })

  const onChangeHandle = (event) =>{
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({...data,[name]:value}))
  }

  const placeOrder = async(event)=>{
    event.preventDefault();
    let orderItems = []
    food_List.map((item)=>{
      console.log(item)
      if(cartItems[item._id]>0){
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id]
        orderItems.push(itemInfo)
      }
    })
    let orderData = {
      address:data,
      items : orderItems,
      amount: getTotalCartAmount()+2
    }

    let res =await axios.post(url+"/api/order/place",orderData,{headers:{token}})
    if(res.data.success){
      alert(res.data.message)
      setTimeout(() => {
        navigate('/Myorder')
      }, 2000);
    }
    else{
      alert("Erorr: "+res.data.message)
    }
  }

  useEffect(() => {
   if(!token){
    navigate('/cart')
   }else if(getTotalCartAmount()===0){
    navigate('/cart')
   }
  }, [token])

  const handleOrder = ()=>{
    alert
  }
  
  
  return (
    <>
      <form action="post" onSubmit={placeOrder} className='flex justify-between align-start gap-12 mt-24 flex-col-reverse md:flex-row'>
        <div className='w-full md:max-w-[max(30%,500px)]'>
          <p className='text-3xl font-bold mb-10'>Delivery Information</p>
          <div className='flex gap-3'>
            <input type="text" name="firstName" onChange={onChangeHandle} value={data.firstName}  required placeholder='First name' className='mb-4 w-full p-3 border-2 border-slate-300 rounded-md outline-blue-500 md:text-base text-xs'/>
            <input type="text" name="lastName" onChange={onChangeHandle} value={data.lastName}  required placeholder='Last name' className='mb-4 w-full p-3 border-2 border-slate-300 rounded-md outline-blue-500 md:text-base text-xs'/>
          </div>
          <div>
            <input name="email" onChange={onChangeHandle} value={data.email}
            type="email" required placeholder='Email Address' className='mb-4 w-full p-3 border-2 border-slate-300 rounded-md outline-blue-500'/>
            <input name="street" onChange={onChangeHandle} value={data.street} type="text" required placeholder='Street' className='mb-4 w-full p-3 border-2 border-slate-300 rounded-md outline-blue-500 md:text-base text-xs'/>
          </div>
          <div className='flex gap-3'>
            <input name="city" onChange={onChangeHandle} value={data.city} type="text" placeholder='City' className='mb-4 w-full p-3 border-2 border-slate-300 rounded-md outline-blue-500 md:text-base text-xs'/>
            <input  name="state" onChange={onChangeHandle} value={data.state} type="text" required placeholder='State' className='mb-4 w-full p-3 border-2 border-slate-300 rounded-md outline-blue-500 md:text-base text-xs'/>
          </div>
          <div className='flex gap-3'>
            <input name="zipcode" onChange={onChangeHandle} value={data.zipcode} type="text" required placeholder='Zip code' className='mb-4 w-full p-3 border-2 border-slate-200 rounded-md  outline-blue-500 md:text-base text-xs'/>
            <input name="country" onChange={onChangeHandle} value={data.country} type="text" required placeholder='Country' className='mb-4 w-full p-3 border-2 border-slate-300 rounded-md outline-blue-500 md:text-base text-xs'/>
          </div>
          <div>
            <input name="phone" onChange={onChangeHandle} value={data.phone} type="text" required placeholder='Phone number' className='mb-4 w-full p-3 border-2 border-slate-300 rounded-md outline-blue-500 md:text-base text-xs'/>
          </div>
        </div>

        <div>
          <div className='justify-between md:w-[35vw]'>
            <div className='flex flex-1 flex-col gap-5'>
              <h2 className='font-bold text-2xl mb-4'>Cart Totals</h2>
              <div className='text-slate-600'>
                <div className='flex justify-between'>
                  <p>Subtotal</p>
                  <p>{getTotalCartAmount()}</p>
                </div>
                <hr className='my-3' />
                <div className='flex justify-between '>
                  <p>Delivery Fee</p>
                  <p>2</p>
                </div>
                <hr className='my-3' />
                <div className='flex justify-between'>
                  <b>Total</b>
                  <b>{getTotalCartAmount() + 2}</b>
                </div>
              </div>
              <button type="submit" onClick={handleOrder}className='border-none text-white bg-orange-500 w-[max(15vw,200px)] py-3'>PROCEED TO PAYMENT</button>
            </div>
          </div>
        </div>
      </form>
    </>
  )
}

export default PlaceOrder
