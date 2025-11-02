import React from "react";
import { useStorage } from "../Context/StoreContext";
import { assets } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    food_List,
    cartItems,
    addToCart,
    reduceQuantity,
    removeFromCart,
    getTotalCartAmount,
    url,
  } = useStorage();
  const navigate = useNavigate();
  

  return (
    <div>
      <div className="mt-10 md:text-sm text-xs">
        <div className="grid grid-cols-6 place-items-center text-slate-500 font-semibold">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />

        {Object.keys(cartItems).length === 0 ? (
          <p className="font-bold text-xl mt-2">Your cart is empty.</p>
        ) : (
          food_List.filter((item) => cartItems[item._id])
            .map((item) => (
              <div key={item._id} className="grid grid-cols-6 place-items-center my-5">
                <img
                  src={url + "/images/" + item.image}
                  alt={item.name}
                  className="md:h-14 md:w-14 h-8 w-8 object-cover"
                />
                <p>{item.name}</p>
                <p>&#x20B9; {item.price}</p>
                <div className="flex space-x-2">
                  <img
                    onClick={() => reduceQuantity(item._id)}
                    src={assets.minus_circle}
                    alt="Remove one"
                    className="md:h-6 md:w-6 h-4 w-4 cursor-pointer"
                  />
                  <p>{cartItems[item._id]}</p>
                  <img
                    onClick={() => addToCart(item._id)}
                    src={assets.plus_circle}
                    alt="Add one"
                    className="md:h-6 md:w-6 h-4 w-4 cursor-pointer"
                  />
                </div>
                <p>&#x20B9; {item.price * cartItems[item._id]}</p>
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="cursor-pointer"
                >
                  <img src={assets.delete2} alt="Remove" />
                </button>
              </div>
            ))
        )}
      </div>
      <hr className="mt-14" />
      <div className="mt-2 flex flex-col-reverse justify-between md:gap-48 md:flex-row gap-10">
        <div className="flex flex-1 flex-col gap-5">
          <h2 className="font-bold">Cart Totals</h2>
          <div className="text-slate-600">
            <div className="flex justify-between">
              <p>Subtotal</p>
              <p>&#x20B9; {getTotalCartAmount()}</p>
            </div>
            <hr className="my-3" />
            <div className="flex justify-between">
              <p>Delivery Fee</p>
              <p>&#x20B9; {getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr className="my-3" />
            <div className="flex justify-between">
              <b>Total</b>
              <b>&#x20B9; {getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</b>
            </div>
          </div>
          <button
            className="border-none text-white bg-orange-500 w-[max(15vw,200px)] py-3"
            onClick={() => navigate("/order")}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
        <div>
          <div className="flex-1 text-gray-600">
            <p className="font-semibold">If you have a promo code, Enter it here</p>
            <div className="mt-3 flex md:justify-between align-middle rounded-md">
              <input
                type="text"
                placeholder="Promo Code"
                className="bg-slate-200 border border-gray-300 focus:outline-2 w-[max(10vw,300px)] outline-blue-500 pl-3 mr-1 rounded-md"
              />
              <button
                type="submit"
                className="w-[max(10vw,120px)] py-3 px-1 bg-black border-none text-white rounded-md"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
