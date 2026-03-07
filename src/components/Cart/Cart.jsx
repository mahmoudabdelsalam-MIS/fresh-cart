import React, { useContext, useEffect, useState } from "react";
import { Table } from "flowbite-react";
import { Button } from "flowbite-react";

import classes from "./cart.module.css";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/authContext";
import ProductDetails from "../ProductDetails/ProductDetails";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { motion, stagger } from "framer-motion";
import axios from "axios";

export default function Cart() {
  const { cartDetails, removeFromCart, updateCart, clearCart , numOfCartItems} = useContext(CartContext);
  const {authToken} = useContext(AuthContext)
  console.log(cartDetails);
  console.log(authToken);

  
  

  async function removeProductFromCart(productId) {
    const res = await removeFromCart(productId);
    if (res.status === "success") {
      toast.success("product Removed sucessfully");
    } else {
      toast.dark("Faild to Remove");
    }
  }
  

  async function updateQuantity(productId, count) {
    const res = await updateCart(productId, count);
    if (res.status === "success") {
      toast.success("product added successfully");
    } else {
      toast.dark("Faild to add Product");
    }
  }

  useEffect(() => {
    document.title = 'cart page'
  } , [cartDetails])//يرندر الكمبوننت كل ما الكارت ديتيلز تتغير اة كل ما يحصل اي تغيير ف الكارت

  return (
    <div>
      <>
        <section className="font-exo">
          <div className="py-10 px-3">
            

            {cartDetails && cartDetails.products.length > 0 ? (//لو ف منتجات ف الكارت
              <div className="space-y-2">
                <div className="flex items-center ">
                  <div className="flex items-center justify-center  w-12 h-12 bg-orange-500 text-white rounded-xl">
                    <i class="fa-solid text-3xl fa-cart-shopping"></i>
                  </div>
                  <h2 className="font-bold pl-3 text-3xl">Shopping Cart</h2>
                </div>
                <p className="text-gray-500 font-semibold">You have <span className="text-orange-400">{numOfCartItems} items</span> in your cart</p>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 ">
                    <div className="space-y-4">
                      {cartDetails.products.map((product)=>(
                        <motion.div 
                          initial={{opacity:0 , x:-20}}
                          whileInView={{opacity:1 , x:0}}
                          transition={{duration:0.5}}
                          viewport={{ once: true }}
                          className="p-4 bg-white border-1 border-gray-200 shadow-md rounded-2xl" key={product.id}>
                          <div className="flex gap-4 sm:gap-6">
                            <Link to={`/product-details/${product.product._id}/${product.product.category._id}`}  className="relative shrink-0 group">
                            <div className="flex items-center w-24 h-24 sm:w-32 sm:h-32 overflow-hidden bg-gray-50 p-6 rounded-2xl ">
                              <img
                              className="group-hover:scale-105 transition-all"
                              src={product.product.imageCover}
                              alt={product.product.imageCover} />
                              </div>
                            </Link>
                            <div className="flex w-full flex-col items-start gap-3">
                              
                              <Link to={`/product-details/${product.product._id}/${product.product.category._id}`}  className="font-semibold text-lg hover:text-red-600 transition-all cursor-pointer">{product.product.title}</Link>
                              <div className="rounded-full bg-green-100 text-green-600 font-medium text-xs   px-2.5 py-1 ">
                                <p>{product.product.category.name}</p>
                              </div>
                              <p className="font-bold text-xl text-orange-500">{product.price} EGP</p>
                              <div className="flex  justify-between w-full">

                              <div className="flex items-center bg-gray-50 rounded-xl p-1 border-1 border-gray-200">

                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      product.product.id,
                                      product.count - 1
                                    )
                                  }
                                  type="button"
                                  id="decrement-button-1"
                                  data-input-counter-decrement="counter-input-1"
                                  className="flex items-center justify-center w-8 h-8  bg-white rounded-lg border-1 roder-gray-200 shadow-md"
                                >
                                  <svg
                                    className="w-4 h-4 font-bold text-gray-400  "
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      stroke="currentColor"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M5 12h14"
                                    /></svg>
                                </button>

                                <span className="font-bold text-lg px-4 ">{product.count}</span>

                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      product.product.id,
                                      product.count + 1
                                    )
                                  }
                                  type="button"
                                  id="increment-button-1"
                                  data-input-counter-increment="counter-input-1"
                                  className="flex items-center justify-center bg-orange-500 rounded-lg w-8 h-8 shadow-md border-1 border-gray-200"
                                >
                                  <svg
                                    className="w-4 h-4 text-white"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      stroke="currentColor"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M5 12h14m-7 7V5"
                                    />
                                  </svg>
                                </button>

                              </div>

                              <div className="flex items-center">
                                <div className="">
                                  <div
                                  ><p className="text-right text-xs font-semibold text-gray-400">tottal</p>
                                  </div>
                                  <div>
                                    <p><span className="text-2xl font-extrabold ">{product.price*product.count}</span> <span className="text-right text-xs text-gray-400 font-semibold">EGP</span></p>
                                    
                                  </div>
                                  
                                </div>
                                  <button
                                  onClick={()=>{
                                    removeProductFromCart(product.product.id)
                                  }}
                                  type="button"
                                  className="flex items-center justify-center w-10 h-10 rounded-lg text-white bg-orange-500 ml-3">
                                  <i class="fa-solid text-xl fa-trash"></i>
                                  </button>
                              </div>

                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    <div className="py-4">
                      <hr className="text-gray-400" />
                      <div className="flex justify-between items-center py-3">
                        <Link className="text-orange-500/80 font-semibold hover:text-orange-600/80 transition-all" to={"/"}>← Continue Shopping</Link>
                        <div className="flex items-center font-bold gap-2 text-gray-400">
                          <i class="fa-solid fa-trash"></i>
                          <button
                          onClick={clearCart}
                          type="button"
                          
                          >Clear all Items</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <motion.div 
                  initial={{opacity:0 , x:20}}
                  whileInView={{opacity:1 , x:0}}
                  transition={{duration:0.5}}
                  viewport={{ once: true }}
                  className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-md border-1 border-gray-100 overflow-hidden sticky top-4">
                      <div className="bg-gray-900 p-3">
                        <h2 className="text-white font-bold text-xl">Order Summary</h2>
                      </div>
                      <div className="p-3 ">
                      <div className="flex items-center justify-between">
                        <h4 className="text-gray-700 font-normal ">Subtotal (<span>{numOfCartItems}</span> items)</h4>
                        <p className="text-gray-700 font-semibold text-lg">{cartDetails.totalCartPrice} EGP</p>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b-2 border-gray-200">
                        <h4 className="text-gray-700 font-normal ">Shipping</h4>
                        <p className="text-orange-500 ">Calculated at checkout</p>
                        </div>
                      </div>
                      <div className="px-3">
                      <div className="flex items-center justify-between ">
                        <h4 className="text-gray-700 font-bold text-xl ">Estimated Total</h4>
                        <p className="text-gray-700 font-semibold text-lg ">{cartDetails.totalCartPrice} EGP</p>
                        
                        </div >
                        <div className="border-b-2 border-gray-200">
                        <div className="w-full flex justify-center pb-2 pt-3 px-4 ">
                        {authToken ? (
                          <Link
                          className="btn w-full font-bold hover:bg-orange-600 bg-orange-500 rounded-xl px-10 text-white py-2.5"
                          to="/checkout"
                          > 
                          Checkout
                          </Link>
                        ) : (<>
                          <Link
                          className="btn w-full font-bold hover:bg-orange-600 bg-orange-500 rounded-xl px-10 text-white py-2.5"
                          to="/login"
                          > 
                          <i class="fa-solid fa-user"></i>
                          Login To Checkout
                          </Link>
                          
                          </>
                        )}
                        </div>
                        <p className="text-center text-xs pb-3  text-gray-400">Don't have an account? <Link to={"/register"} className="text-orange-500">Sign UP</Link></p>
                        </div>
                          <div className="flex flex-col text-xs text-gray-500 gap-2 py-3">
                          <p>✓ Your cart items will be saved</p>
                          <p>✓ Track your orders easily</p>
                          <p>✓ Access exclusive member deals</p>
                          </div>
                        </div>
                    </div>
                  </motion.div>
                </div>
                
                
              </div>
            ) : (//لو مفيش منتجات ف الكارت
              <section className={`{${classes.notFound}}`}>
              <div className="py-5 px-3">
                  <div className=' flex justify-center items-center py-4'>
                    <div className='relative text-orange-500 w-56 h-32 p rounded-lg bg-gradient-to-tl from-red-100/50   to-orange-50 shadow-md border-1 border-orange-200 flex justify-center items-center'>
                      <i class="fa-solid text-7xl fa-cart-shopping"></i>
                    </div>
                    </div>
                    <div className=' bg-white rounded-md flex flex-col items-center justify-center'>
                      <p className='text-5xl font-extrabold text-center py-4'>Oops! Cart is Empty</p>
                      <p className='text-2xl font-bold text-gray-400'>Go explore our products and find something you love!</p>
                    </div>    
                    <div className='flex justify-center items-center py-4'>
                      <Link to={"/"} className='btn group py-3 px-10 rounded-lg bg-orange-500 hover:bg-orange-600 mx-6 transition-all hover:scale-105 text-white font-bold'> <i class="fa-solid group-hover:-translate-y-1 transition-all pr-6 fa-house"></i>  Go To HomePage</Link>
                      <Link to={"/products"}  className='btn group py-3 px-10 rounded-lg bg-black border-1 hover:bg-gray-200 transition-all hover:scale-105 text-white font-bold'> <i class="fa-solid group-hover:-translate-x-1 transition-all fa-arrow-left"></i>  Go To Products</Link>
      
                    </div>
                  
              </div>
                    </section>
            )}
          </div>
        </section>
      </>
    </div>
  );
}
