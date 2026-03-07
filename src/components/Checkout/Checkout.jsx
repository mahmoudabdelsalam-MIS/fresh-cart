import React, { useContext, useState } from "react";
import classes from "./Checkout.module.css";
import { FloatingLabel } from "flowbite-react";
import { Button, Alert } from "flowbite-react";
import { HiInformationCircle } from "react-icons/hi";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { toast } from "react-toastify";
import { motion, stagger } from "framer-motion";
import PageHeader from "../PageHeader/PageHeader";


export default function Checkout() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [active, setActive] = useState(false);
  const { handelePayment , getCartDetails , cartDetails ,  numOfCartItems} = useContext(CartContext);


  const handleSubmit = async (e) => {
  e.preventDefault(); // تمنع الفورم من عمل reload


  if (!isOnline && !isOffline) {// لو الاتنين ب فولس معني كدا انه مختارش اي وسيله دفع طلعله انه يختار الاول قبل ما تبعت الفورم لكن لو الشرط دا متحققش هيبعت الفورم عادي
    toast.error("Please select a payment method"); // 
    return;
  }
  formik.handleSubmit(e)//لكن لو الشرط متحققش يبقا انت اخترت طريقه دفع ساعتها ابعت القيم و خش ع فانكشن الاون سابمت
}

  async function onSubmit(values) {
    console.log("submit", values);
    const res = await handelePayment(values, isOnline);
    if (res.status === "success") {
      localStorage.setItem("details", values.details); //بخزن الداتا الي العميل سجلها عشان عايزها ف صفحه الاوردرات
      localStorage.setItem("city", values.city);
      localStorage.setItem("phone", values.phone);
      if (isOnline) {
        location.href = res.session.url;
        
      } else{
        toast.success("Order Completed success");
        setTimeout(() => {
          // استخدم window.location بدلاً من navigate لإجبار إعادة التحميل
          window.location.href = "/allorders";
        }, 3000);
      }
    } else {
      toast.error("erorrr");
    }
    // حدث الـ cartDetails فورًا
    await getCartDetails();//بعد ما العمليه تنجح في الاخر حدث الكارت الي هي بقت فاضيه تبقا فاضيه فورا من غير متعمل رفرش
    console.log("FULL RESPONSE:", res);
  }
  console.log("isonline",isOnline);
  console.log("isoffline",isOffline);
  console.log(cartDetails);
  
  
      const initialValues={
      details:"",
      city:"",
      phone:"",
    }
      const validationSchema = Yup.object().shape({
        phone: Yup.string().matches(/^01[0-9]{9}$/, "Enter a valid Egyptian phone number").required() ,
      });
  
  const formik = useFormik({
    initialValues,
    onSubmit,
    validationSchema
  });

  const preventDeafult = async (e) => {
    e.preventDefault();}

  return (
    <div>
      <>
        <section className={`{${classes.Checkout}} py-20 font-exo`}>
          
          <div className="  px-3 mb-6">
            <div className=" ">
              <form className="" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                  <motion.div 
                  initial={{opacity:0 , x:-20}}
                  whileInView={{opacity:1 , x:0}}
                  transition={{duration:0.5}}
                  viewport={{ once: true }}
                  className="bg-white shadow-md overflow-hidden rounded-2xl border-1 border-gray-200">
                    <div className="bg-gradient-to-r from-orange-400 to-green-600 px-6 py-3 space-y-1 text-white">
                      <div className="flex gap-2 items-center">
                        <i class="fa-solid fa-house"></i>
                        <p className="text-xl font-bold">Shipping Address</p>
                      </div>
                      <p className="text-white/90 ">Where should we deliver your order?</p>
                    </div>

                    <div className="p-6 space-y-8">
                    <div className="border-1 border-blue-200 px-4 py-3 bg-blue-100 rounded-xl flex items-center justify-start">
                      <div className="w-8 h-8 bg-blue-200 flex justify-center items-center rounded-full">
                        <i class="fa-solid fa-circle-info text-blue-600"></i>
                      </div>
                      <div className="flex flex-col justify-center items-start pl-2 text-sm">
                        <p className="text-blue-800 ">Delivery Information</p>
                        <p className="text-blue-500">Please ensure your address is accurate for smooth delivery</p>
                      </div>
                    </div>
                    
                     <FloatingLabel
                      required
                      placeholder=""
                      type="text"
                      variant="outlined"
                      label="Adress"
                      name="details"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />

                      <FloatingLabel
                      placeholder=""
                        type="text"
                        required
                        variant="outlined"
                        label="city"
                        name="city"
                        value={formik.values.city}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />

                <FloatingLabel 
                type='tel' 
                variant="outlined" 
                label="Phone" 
                name='phone'
                value={formik.values.phone} 
                onChange={formik.handleChange} 
                onBlur={formik.handleBlur}/>
                {formik.errors.phone && formik.touched.phone &&(
                  <span className='text-red-500 inline-block mb-4'>{formik.errors.phone}</span>)}
                      </div>
                  </motion.div>

                  <motion.div 
                  initial={{opacity:0 , x:-20}}
                  whileInView={{opacity:1 , x:0}}
                  transition={{duration:0.5}}
                  viewport={{ once: true }}
                  className="bg-white shadow-md overflow-hidden rounded-2xl border-1 border-gray-200">


                    <div className="bg-gradient-to-r from-orange-400 to-green-600 px-6 py-3 space-y-1 text-white">
                      <div className="flex gap-2 items-center">
                        <i class="fa-solid fa-wallet"></i>
                        <p className="text-xl font-bold">Payment Method</p>
                      </div>
                      <p className="text-white/90 font-semibold">Choose how you'd like to pay</p>
                    </div>
                    <div className="px-4 py-4">
                    <div className="flex flex-col gap-3">
                        <button
                        onClick={() => {
                        setIsOnline(true);
                        setIsOffline(false)
                        }}
                        id="default-checkbox"
                        type="button"
                        className="group p-3.5 w-full rounded-xl border-2  focus:border-orange-400 flex items-center gap-4 group-focus:shadow-md focus:bg-gradient-to-tl focus:from-orange-50 focus:to-emerald-50 transition-all">
                        <div className="w-14 h-12 flex items-center justify-center rounded-xl bg-gray-200 group-focus:bg-gradient-to-tl group-focus:from-red-500 group-focus:to-blue-600  transition-all">
                        <i class="fa-solid text-white text-xl fa-credit-card"></i>
                        </div>
                          
                        <div className="flex flex-col justify-end items-start w-full">
                          <p className="text-md font-bold group-focus:text-red-700">Pay Online</p>
                          <p className="text-gray-400">Secure payment with Credit/Debit Card via Stripe</p>
                          <div className="flex pt-2">
                            <img className="h-5" src="https://img.icons8.com/color/48/visa.png" alt="visa" />
                            <img alt="Mastercard" className="h-5" src="https://img.icons8.com/color/48/mastercard.png"/>
                            <img alt="Amex" className="h-5" src="https://img.icons8.com/color/48/amex.png"/>
                          </div>
                        </div>
                        <div className="w-8 h-7 rounded-full flex items-center justify-center transition-all bg-gray-200 border-2 border-gray-200 group-focus:bg-gradient-to-tl group-focus:from-red-500 group-focus:to-blue-600 text-white transition-all">
                          <i class="fa-solid  fa-check"></i>
                        </div>
                          
                      </button>

                        <button
                        onClick={() => {
                        setIsOnline(false);
                        setIsOffline(true)
                        }}
                        id="default-checkbox"
                        type="button"
                        className="group p-3.5 w-full rounded-xl border-2  focus:border-orange-400 flex items-center gap-4 group-focus:shadow-md focus:bg-gradient-to-tl focus:from-orange-50 focus:to-emerald-50 transition-all">
                        <div className="w-14 h-12 flex items-center justify-center rounded-xl bg-gray-200 group-focus:bg-gradient-to-br group-focus:from-orange-500 group-focus:to-green-600 transition-all">
                        <i class="fa-solid text-white text-xl fa-money-bill"></i>
                        </div>
                          
                        <div className="flex flex-col justify-end items-start w-full">
                          <p className="text-md font-bold group-focus:text-red-700">Cash on Delivery</p>
                          <p className="text-gray-400">Pay When your order arrives at your doorstep</p>
                        </div>
                        <div className="w-8 h-7 rounded-full flex items-center justify-center transition-all bg-gray-200 border-2 border-gray-200 group-focus:bg-gradient-to-br group-focus:from-orange-500 group-focus:to-green-600 text-white transition-all">
                          <i class="fa-solid  fa-check"></i>
                        </div>
                          
                      </button>
                    </div>

                    <div className="border-1 border-blue-200 px-4 py-3 bg-blue-100   my-3 rounded-xl flex items-center justify-start">
                      <div className="w-8 h-8 bg-blue-200 flex justify-center items-center rounded-full">
                        <i class="fa-solid fa-circle-info text-blue-600"></i>
                      </div>
                      <div className="flex flex-col justify-center items-start pl-2 text-sm">
                        <p className="text-blue-800 ">Delivery Information</p>
                        <p className="text-blue-500">Please ensure your address is accurate for smooth delivery</p>
                      </div>
                    </div>


                  </div>
                  </motion.div>
                </div>



                <div className="lg:col-span-1 space-y-6 sm:mt-5 lg:mt-0 ">
                  <motion.div 
                  initial={{opacity:0 , x:20}}
                  whileInView={{opacity:1 , x:0}}
                  transition={{duration:0.5}}
                  viewport={{ once: true }}
                  className="pl-6 sm:px-0 lg:px-6 sticky top-4 ">
                  <div className="bg-white shadow-md overflow-hidden rounded-2xl border-1 border-gray-200 ">
                    <div className="bg-gradient-to-r from-orange-400 to-green-600 px-6 py-3 space-y-1 text-white ">
                      
                      <div className="flex gap-2 items-center ">
                        <i class="fa-solid fa-bag-shopping"></i>
                        <p className="text-xl font-bold">Order Summary</p>
                      </div>
                      <p className="text-gray-200 ">{numOfCartItems} item</p>
                    </div>
                    <div className="px-3 py-3">
                    <div className="space-y-3 max-h-56 overflow-y-auto ">
                        {
                          cartDetails?.products?.map((item) => (
                      <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 bg-gray-50">
                          
                          <img className="w-14 h-14 rounded-xl" src={item?.product?.imageCover} alt="" />
                          <div className="w-full">
                            <p className="text-sm font-semibold">{item?.product.title}</p>
                            <p className="text-sm text-gray-400">{item?.count} × {item?.price}</p>
                          </div>
                          <div className="">
                            <p className="font-bold">{item?.count*item?.price}</p>
                          </div>
                        </div>
                        ))}
                      </div>
                    
                    <hr className="text-red-200 my-3" />
                    <div className="flex items-center justify-between py-3">
                      <p className="text-xl font-bold">Total Price</p>
                      <p><span className="text-2xl font-bold text-orange-500">{cartDetails?.totalCartPrice}</span> EGP</p>
                    </div>
                    {isOnline ? (
                    
                    <Button className="w-full shadow-md flex flex-col justify-center items-center py-1.5 bg-gradient-to-r from-orange-400 to-green-600 text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-green-700 transition-all rounded-xl" type="submit" color="green">
                    <p className="font-bold text-base  flex items-center justify-center"> <i class="fa-solid mx-2 fa-shield-halved"></i> Proceed to payment</p>
                    </Button>
                    ) : (
                    <Button className="w-full shadow-md flex flex-col justify-center items-center py-1.5 bg-gradient-to-r from-orange-400 to-green-600 text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-green-700 transition-all rounded-xl" type="submit" color="green">
                    <p className="font-bold text-base  flex items-center justify-center"> <i class="fa-solid mx-2 fa-box"></i> Place Order</p>
                    </Button>
                    )}
                    <hr className="text-red-200 my-3" />
                    <div className="flex justify-center items-center  text-xs text-gray-400">
                      <div className="flex justify-center px-2 border-r border-gray-200">
                        <i class="fa-solid mx-1 text-yellow-400 fa-shield-halved"></i>
                        <p>Secure</p>
                      </div>
                        <div className="flex justify-center px-2">
                        <i class="fa-solid mx-1 text-blue-500 fa-truck"></i>
                        <p>Fast Delivery</p>
                      </div>
                        <div className="flex justify-center px-2 border-l border-gray-200">
                        <i class="fa-solid mx-1 text-orange-500 fa-box"></i>
                        <p>Easy Returns</p>
                      </div>
                    </div>


                  </div>
                    </div>
                  </motion.div>
                </div>    
              </div>
              </form>
              
            </div>
          </div>
        </section>
      </>
    </div>
  );
}
