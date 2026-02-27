import React, { useState, useEffect } from "react";
import axios from "axios";
import { createContext, useContext } from "react";
import { AuthContext } from "./authContext";

export const CartContext = createContext(null);

export default function CartContextProvider({ children }) {
  const { authToken } = useContext(AuthContext);
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [cartDetails, setCartDetails] = useState(null);
  const [cartId, setCartId] = useState(null);
  const [userId, setUserId] = useState(null);
  const API_URL = "https://ecommerce.routemisr.com/api/v1/cart";
  const headers = {
    token: authToken,
  };

  async function getCartDetails() {
    try {
      const { data } = await axios.get(API_URL, { headers });
      console.log(data);
      if (data.status === "success") {
        setNumOfCartItems(data.numOfCartItems);
        setCartDetails(data.data);
        setCartId(data.cartId);
        setUserId(data.data.cartOwner);
        
      }
      return data;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async function addToCart(productId) {
    try {
      const { data } = await axios.post(API_URL, { productId }, { headers });
      if (data.status === "success") {
        await getCartDetails();
      }

      console.log(data);
      return data;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async function removeFromCart(productId) {
    try {
      const { data } = await axios.delete(API_URL + "/" + productId, {
        headers,
      });
      if (data.status === "success") {
        //update data
        setNumOfCartItems(data.numOfCartItems);
        setCartDetails(data.data);
        setCartId(data.cartId);
        setUserId(data.data.cartOwner);
      }
      return data;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async function updateCart(productId, count) {
    try {
      const { data } = await axios.put(
        API_URL + "/" + productId,
        { count },
        { headers }
      );
      if (data.status === "success") {
        setNumOfCartItems(data.numOfCartItems);
        setCartDetails(data.data);
        setCartId(data.cartId);
        setUserId(data.data.cartOwner);
      }
      return data;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async function clearCart() {
    try {
      const { data } = await axios.delete(API_URL, { headers });
      console.log(data);
      if (data.message === "success") {
        setNumOfCartItems(0);
        setCartDetails(null);
        setCartId(null);
        setUserId(data.data.cartOwner);
      }
      return data;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async function handelePayment(shippingAddress, isOnline) {
    const API_URL = isOnline
      ? `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:5173`
      : `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`;
    try {
      const { data } = await axios.post(
        API_URL,
        { shippingAddress },
        { headers }
      );
      if (data.message === "success") {
        setNumOfCartItems(0);
        setCartDetails(null);
        setCartId(null);
      }
      return data;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  useEffect(() => {
    authToken && getCartDetails();
  }, [authToken]);


  return (
    <CartContext.Provider
      value={{
        numOfCartItems,
        userId,
        clearCart,
        updateCart,
        removeFromCart,
        cartDetails,
        addToCart,
        getCartDetails,
        handelePayment,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
