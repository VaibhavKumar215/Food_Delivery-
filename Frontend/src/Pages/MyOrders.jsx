import React, { useEffect, useState } from 'react';
import { useStorage } from '../Context/StoreContext';
import axios from 'axios';
import { assets } from '../assets/assets';

const MyOrders = () => {
  const { url, token } = useStorage();
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.post(url+"/api/order/userOrder",{},{ headers: { token } }
      );
      setData(res.data.data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  if (!data.length) {
    return (
      <div className="my-12">
        <h2 className="font-bold text-2xl">My Orders</h2>
        <p className="mt-7 text-gray-600">You have no orders yet.</p>
      </div>
    );
  }

  return (
    <div className="my-12">
      <h2 className="font-bold text-2xl">My Orders</h2>
      <div className="flex flex-col gap-5 mt-7">
        {data.slice().reverse().map((order, index) => {
          const formattedDate = order.date
            ? new Date(order.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })
            : 'N/A';

          return (
            <div
              key={index}
              className="grid md:grid-cols-custom-1 grid-cols-custom-2 items-center md:gap-7 gap-1 md:text-sm text-xs px-5 py-3 text-gray-600 border-2 border-solid border-orange-500"
            >
              <img src={assets.parcel} alt="Parcel" className="w-20" />
              <p>
                {order.items.map((item, idx) =>
                  idx === order.items.length - 1
                    ? `${item.name} x ${item.quantity}`
                    : `${item.name} x ${item.quantity}, `
                )}
              </p>
              <p>&#x20B9;{order.amount}.00</p>
              <p>Items: {order.items.length}</p>
              <p>
                <span className="text-orange-500">&#x25cf;</span>
                <b className="font-semibold ml-1">{order.status}</b>
              </p>
              <p className='text-xs'>Order Date: {formattedDate}</p>
              <button onClick={fetchOrders} className="border-none py-3 rounded-md bg-red-100 cursor-pointer text-gray-500 font-bold md:text-sm text-xs">
                Track Order
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyOrders;
