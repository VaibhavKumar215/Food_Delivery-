import React from 'react'
import Navebar from './Component/Navebar'
import Slidebar from './Component/Sidebar'
import { Routes, Route } from 'react-router-dom'
import Add from './Page/Add'
import List from './Page/List'
import Order from './Page/Order'
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {

  const url ='http://localhost:3000'

  return (
    <>
      <ToastContainer/>
      <Navebar />
      <hr />
      <div className='flex'>
        <Slidebar />
        <Routes>
          <Route path="/" element={<Add url={url}/>} />
          <Route path="/list" element={<List url={url}/>} />
          <Route path="/order" element={<Order url={url}/>} />
        </Routes>
      </div>
    </>
  )
}

export default App
