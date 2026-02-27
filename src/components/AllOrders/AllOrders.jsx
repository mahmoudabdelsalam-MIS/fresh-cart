import React, { useContext, useEffect, useState } from "react";
import classes from "./allOrders.module.css";
import axios from "axios";
import { CartContext } from "../../context/CartContext";

export default function AllOrders() {
  const { userId } = useContext(CartContext);
  async function getMyOrders() {

    try {
      const { data } = axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`
      );
      return data
      
    } catch (error) {
      console.log(error);
      return error;
    } 
  }

  useEffect(()=>{
   userId && getMyOrders()
  },[userId])
  return (
    <div>
      <>
        <section className={`{${classes.allOrders}}`}>
          <div className="container mx-auto px-3">
            <h2>All orders</h2>
          </div>
        </section>
      </>
    </div>
  );
}
