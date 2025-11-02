import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const Order = ({url}) => {

  const [orders, setOrders] = useState([])
  const fetchALlOrders = async()=>{
    const res = await axios.get(url+"/api/order/list")
    if(res.data.success){
      setOrders(res.data.data)
    }
    else{
      toast.error("Error in fetching Orders")
    }
  }

  useEffect(() => {
   fetchALlOrders()
  }, [])

  const statusHandler = async(event,orderId)=>{
    const res = await axios.post(url+"/api/order/status",{orderId,status:event.target.value})

    if(res){
      await fetchALlOrders();
    }
  }
  
  return (
    <div className='w-11/12 m-2'>
      <h3>Order Page</h3>
      <div className=''>
        {orders.map((order,index)=>(
          <div key={index} className='grid md:grid-cols-custom grid-cols-custom2 gap-8 items-start border-2 border-solid border-orange-500 md:p-5 py-4 px-2 my-8 md:text-base text-xs text-gray-600'>
            <img src={assets.parcel} alt=""/>
            <div>
              <p className='font-semibold'>
                {order.items.map((item,index)=>{
                  if(index===order.items.length-1){
                    return item.name + " x " + item.quantity
                  }
                  else{
                    return item.name + " x " + item.quantity + ", "
                  }
                })}
              </p>
              <p className='font-semibold mt-8 mb-1'>{order.address.firstName+" "+order.address.lastName}</p>
              <div className='mb-3'>
                <p>{order.address.street+","}</p>
                <p>{order.address.city+", "+order.address.state+", "+order.address.country+", "+order.address.zipcode}</p>
              </div>
              <p className=''>{order.address.phone}</p>
            </div>
            <p>Items : {order.items.length}</p>
            <p>&#x20B9; {order.amount}</p>
            <select onChange={(event)=>statusHandler(event,order._id)} value={order.status} className='bg-slate-50 border-2 border-solid border-slate-500 w-[max(13vw,120px)] md:p-2 p-1 md:text-base text-xs outline-none cursor-pointer'>
              <option value="Food Processing">Food Processing</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Order
