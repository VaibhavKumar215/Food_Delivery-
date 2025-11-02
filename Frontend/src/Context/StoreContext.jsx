import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

export const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});
  const url = "http://localhost:3000"
  const [token, setToken] = useState("")
  const [food_List, setFoodList] = useState([])

  const addToCart = async (id) => {
    setCartItems((prev) => ({
      ...prev,
      [id]: prev[id] ? prev[id] + 1 : 1
    }));
  
    if (token) {
      try {
        await axios.post(url + "/api/cart/add", { itemId: id }, { headers: { token } });
      } catch (error) {
        console.error("Error adding item to cart on the server:", error);
      }
    }
  };
  
  const reduceQuantity = async (id) => {
    setCartItems((prev) => {
      const updatedQuantity = prev[id] - 1;
  
      if (updatedQuantity <= 0) {
        const { [id]: _, ...remainingItems } = prev;
        return remainingItems;
      }
  
      return {
        ...prev,
        [id]: updatedQuantity
      };
    });
  
    if (token) {
      try {
        await axios.post(url + "/api/cart/reduce", { itemId: id }, { headers: { token } });
      } catch (error) {
        console.error("Error reducing item quantity on the server:", error);
      }
    }
  };
  
  const removeFromCart = async (id) => {
    setCartItems((prev) => {
      const { [id]: _, ...remainingItems } = prev;
      return remainingItems;
    });
  
    if (token) {
      try {
        await axios.post(url + "/api/cart/remove", { itemId: id }, { headers: { token } });
      } catch (error) {
        console.error("Error removing item from cart on the server:", error);
      }
    }
  

    if(token){
      await axios.post(url+"/api/cart/remove",{itemId:id},{headers:{token}})
    }
  }

  const getTotalCartAmount = () => {
    let totalAmount = 0;
  
    for (const id in cartItems) {
      const foodItem = food_List.find((item) => item._id === id);
      if (foodItem) {
        totalAmount += cartItems[id] * foodItem.price;
      }
    }
  
    return totalAmount;
  };
  

  const fetchFoodList = async () => {
    const res = await axios.get(url + "/api/food/list")
    setFoodList(res.data.data)
  }

  const loadCartData = async(token)=>{
    const res = await axios.post(url+"/api/cart/get",{},{headers:{token}})
    setCartItems(res.data.cartData)
  }

  useEffect(() => {
    async function loadData() {
      await fetchFoodList()

      if (sessionStorage.getItem("token")) {
        setToken(sessionStorage.getItem("token"))
        await loadCartData(sessionStorage.getItem("token"))
      }
    }

    loadData()
  }, [])

  const contextValue = {
    food_List,
    cartItems,
    addToCart,
    reduceQuantity,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStorage = () => useContext(StoreContext);
