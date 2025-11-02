import React from 'react';
import Navbar from './Components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Cart from './Pages/Cart';
import PlaceOrder from './Pages/PlaceOrder';
import Footer from './Components/Footer';
import MyOrders from './Pages/MyOrders';


const App = () => {

  return (
    <>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/Order" element={<PlaceOrder />} />
          <Route path="/Myorder" element={<MyOrders/>}/>
        </Routes>
      <Footer/>
      
    </>
  );
};

export default App;
