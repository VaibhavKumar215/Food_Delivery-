import React, { useEffect,useState } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'
import { assets } from '../assets/assets'

const List = ({url}) => {

  const [list, setList] = useState([])

  const fetchList = async()=>{
    const res = await axios.get(`${url}/api/food/list`)
    if(res.data.success){
      setList(res.data.data)
    }
    else{
      toast.error("Error: ",res.data.message)
    }
  }

  const removeFood = async(foodId)=>{
    const res = await axios.post(`${url}/api/food/remove`,{id:foodId})
    if(res.data.message){
      toast.success(res.data.message)
    }
    else{
      toast.error("ERror",res.data.message)
    }
    await fetchList()
  }

  useEffect(()=>{
    fetchList()
  },[])

  return (
    <div className='w-11/12 m-2'>
      <div>
        <p className='text-xl font-bold mb-2 text-red-500'>All Food List</p>
        <div>
          <div className='sm:grid grid-cols-custom items-center gap-3 py-3 px-4 border-2 border-solid border-slate-200 text-sm bg-slate-100 hidden mb-5'>
            <b>Image</b>
            <b>Name</b>
            <b>Category</b>
            <b>Price</b>
            <b>Action</b>
          </div>
          {list.map((item,index)=>{
            return(
              <div key={index} className='grid sm:grid-cols-custom  grid-cols-custom1 items-center gap-3 py-3 px-4 border-2 border-solid border-orange-500 sm:text-base text-xs'>
                
                <img src={`${url}/images/`+item.image} alt="Image not Found" className='sm:w-40 sm:h-20 w-16 h-12'/>
                <p className='font-semibold'>{item.name}</p>
                <p>{item.category}</p>
                <p>&#x20B9; {item.price}</p>
                <img onClick={()=>removeFood(item._id)} src={assets.delete2} alt="image not Found" className='cursor-pointer'/>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default List
