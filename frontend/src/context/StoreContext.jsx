import axios from "axios";
import { createContext, useEffect, useState } from "react";
// import { food_list } from "../assets/frontend_assets/assets";

export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {

    const [cartItems, setcartItems] = useState({});
    const [food_list, setfood_list] = useState([]);
    const [isAuth, setIsAuth] = useState(false);

    const url = "http://localhost:3000"

    const addToCart = async (itemId) => {
      if (!itemId) return; // agar itemId hi galat hai to kuch mat karo
      console.log(isAuth);
    
      setcartItems((prev) => {
        const currentQty = prev[itemId] || 0; // agar pehle se nahi hai to 0 se shuru karo
        return { ...prev, [itemId]: currentQty + 1 };
      });
      if (isAuth) {
        await axios.post(url+"/api/cart/add", {itemId}, { withCredentials: true });
      } else {
        console.log("User not logged in");
      }
    };


    const removeFromCart = async (itemId) => {
      setcartItems((prev) => {
        const currentQty = prev[itemId] || 0;
        if (currentQty <= 0) return prev;
        return { ...prev, [itemId]: currentQty - 1 };
      });

      if (isAuth) {
        await axios.post(url+"/api/cart/remove", {itemId}, { withCredentials: true });
      } else {
        console.log("User not logged in");
      }
    };

    const getTotalAmount = ()=> {
      let totalAmount = 0;
      for (const item in cartItems){
        if(cartItems[item] > 0 ){
          let itemInfo = food_list.find((product)=> product._id === item);
          totalAmount += itemInfo.price * cartItems[item]
        }
      }
      return totalAmount;
    }

    const fetchFoodItems = async () => {
      const response = await axios.get(url + "/api/food/list");
      setfood_list(response.data.data);
    }

    const loadCartData = async () => {
      if (!isAuth) return console.log(isAuth)

      const response = await axios.post(url + "/api/cart/get", {}, { withCredentials: true });
      console.log(response.data);
      if (response.data.success) {
        setcartItems(response.data.cartData);
      } else {
        console.log("Failed to load cart data");
      }
    }

    useEffect(() => {
      async function fetchData() {
        await fetchFoodItems();
        await loadCartData();
      }
      fetchData();
    },[isAuth]);

    const contextValue = {food_list, cartItems, setcartItems, addToCart, removeFromCart, getTotalAmount, url, isAuth, setIsAuth}
    return( 
        <StoreContext.Provider value ={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;