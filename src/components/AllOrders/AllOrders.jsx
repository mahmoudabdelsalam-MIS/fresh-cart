import React, { useContext, useEffect, useState } from "react";
import classes from "./allOrders.module.css";
import axios from "axios";
import { CartContext } from "../../context/CartContext";
import { CButton, CCollapse, CCard, CCardBody } from '@coreui/react'
import { Link } from "react-router-dom";


export default function AllOrders() {
  const [openId, setOpenId] = useState(false)
  const { userId } = useContext(CartContext);
  const [orders, setOrders] = useState([]); // State لتخزين الطلبات
  const [isLoading, setIsLoading] = useState(true); // State للتحميل
    const details =   localStorage.getItem ("details"); //بخزن الداتا الي العميل سجلها عشان عايزها ف صفحه الاوردرات
    const city =   localStorage.getItem ("city");
    const phone =   localStorage.getItem ("phone");

    
  console.log(userId);
  
  
  async function getMyOrders() {
    setIsLoading(true);//اظهر زر التحميل قبل ما يفتش الداتا
    try {
      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`
      );
      
      console.log("All Orders", data);
      setOrders(data);//  هنا بنحدد شكل البيانات حسب الـ API
      
      
    } catch (error) {
      console.log(error);
      setOrders([]);
    } finally {
      setIsLoading(false);//في كل الحالات اخفي زر التحميل بعد ما عمليه الفيتش تنجح او تفشل
    }
  }
  
  useEffect(() => {
    if (userId) {//لو في يوزر ايدي خش استدعي الفانكشن و كلو تمام
      getMyOrders();
    } else {//اما لو مفيش يوزر ايدي وقف التحميل و هيظهر ان مفيش يوزر ايدي
      setIsLoading(false);
    }
  }, [userId]);//الرندره تتم ع اساس تغيير اليوزر ايدي

  //  حالة التحميل
  if (isLoading) {
    return <>
    <div className="flex items-center justify-center text-center">
      <i className="fas fa-spinner fa-spin fa-10x"></i>
    </div>
    </>
  }

  //  لو مفيش userId
  if (!userId) {
   <div><p>User Id not found</p></div>
  }
  return (
    <div>
      <section className={classes.allOrders}>
        <div className="px-3">
          <div className="space-y-6 mt-5">
                    <div className="flex justify-between">
                    <div className="flex items-center ">
                  <div className="flex items-center justify-center  w-12 h-12 bg-orange-500 text-white rounded-xl">
                    <i class="fa-solid text-3xl fa-box"></i>
                  </div>
                  
                  <div className="flex flex-col items-start justify-start">
                  <h2 className="font-bold pl-3 text-3xl">Shopping Cart</h2>
                  <p className="text-gray-500 pl-3 font-semibold">Track and manage your <span className="text-orange-400">orders</span></p>
                  </div>
                </div>
                  <Link to={"/"} className="px-4 py-2 hover:bg-yellow-50 rounded-xl transition-all flex items-center text-orange-500 gap-2">
                  <i class="fa-solid text-sm fa-bag-shopping"></i>
                  <p className="-mt-1">Continue Shopping</p>
                  </Link>
                
                </div>
            {orders?.length > 0 ? (
              // عرض الطلبات لو موجودة
              [...orders].reverse().map((order)=>{ //عملنا "تفريط لاراي االاوردرات" عشان نقدر "نعكس ترتيب عرض الاوردرات" بحيث الطلب "الاحدث" يكون فوق و عكسنا عن طريق "ريفرس فانكشن "علي اراي الاوردرات المتفرطه
                //order == كانك جوا الاوردر
                return(
                <div className="bg-white px-2 py-3 shadow-md hover:shadow-lg transition-shadow rounded-xl border-1 border-gray-200">
                  <div className="sm:p-4">
                  <div className="flex flex-row items-start gap-4">

                  


                    <div className="relative shrink-0">
                      <div className=" w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-gray-100 to-white border-gray-100 p-2.5 overflow-hidden">
                      <img src={order.cartItems?.[0]?.product?.imageCover}  alt={order?.cartItems?.[0]?.title} />
                      </div>
                      {order?.cartItems?.length > 1 &&
                      <div className="absolute bg-black text-white rounded-full text-xs font-bold flex items-center justify-center shadow-lg w-7 h-7 -top-2 left-24">
                      <p>+{order?.cartItems?.length}</p>
                      </div>
                      }

                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">


                      <div className="inline-flex flex-col ">
                        <div>
                          <div className="flex items-center text-xs gap-1.5 bg-amber-100 text-orange-400 rounded-lg px-2.5 py-1 mb-2">
                          <i class="fa-solid fa-clock"></i>
                          <p className="font-semibold">Processing</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 ">
                          <i class="fa-solid text-xs text-gray-400 fa-hashtag"></i>
                          <p className="font-bold text-xl -mt-1 text-black">{order?.id}</p>
                        </div>
                      </div>

                      <div className="">
                        <div className="w-10 h-10 shrink-0 rounded-xl flex justify-center items-center bg-gray-100 ">
                        {order.paymentMethodType =="cash"?
                          <i class="fa-solid text-green-500 fa-money-bill"></i>
                          : <i class="fa-brands bg-blue-600 fa-cc-visa"></i>
                        }
                        </div>
                      </div>

                      </div> 
                      
                      
                      <div className="flex flex-wrap items-center gap-3 text-xs  text-gray-500  py-3">
                        <div className="flex items-center gap-1">
                          <i class="fa-solid  fa-calendar"></i>
                          <p className="text-sm font-semibold">{order?.updatedAt?.slice(0, 10)}</p>
                        </div>

                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>

                        <div className="flex items-center gap-1">
                          <i class="fa-solid  fa-box"></i>
                          <p className="text-sm flex items-center font-semibold"><span className="text-base pr-1">{order?.cartItems?.length}</span> items</p>
                        </div>

                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>

                        <div className="flex items-center gap-1">
                          <i class="fa-solid  fa-location-dot"></i>
                          <p className="text-sm font-semibold">{city}</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">

                          <div>
                            <p className="text-gray-400 text-sm font-semibold"><span className="text-black text-3xl font-bold">{order?.totalOrderPrice}</span> EGP</p>
                          </div>
                            {/* زرار الي يفتح و يقفل الكارت ديتيلز */}
                          <div>
                            <button
                            className="px-4 py-2 rounded-xl  bg-orange-500 text-white font-bold text-lg"
                            onClick={() =>
                            setOpenId(openId === order?._id ? null : order?._id)//بنحط ايدي الاوردر ف المتغير دا بنغير حالته ل ايدي البرودكت الي بتدوس عليه بس
                            }
                            >Details</button>

                          </div>
                          
                      </div>
                        
                    </div>
                    
                      </div>
                      {openId === order?._id && (//افتح القايمه للاوردر الي الايدي بتاعه مطابق للي دوست عليه يعني افتح القايمه للاوردر دا بس
                        <div className="mt-3 p-3 bg-gray-100 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div className="flex justify-center items-center rounded-lg text-xs bg-green-200 text-orange-400 w-6 h-6 ">
                              <i class="fa-solid fa-receipt"></i>
                            </div>
                            <div className="py-3">
                              <p className="text-sm font-bold">Order Items</p>
                            </div>
                          </div>
                          <div>
                          <div className="space-y-3 max-h-56 overflow-y-auto ">
                        {
                          order?.cartItems?.map((item) => (
                      <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 bg-gray-50">
                          
                          <img className="w-14 h-14 rounded-xl" src={item?.product?.imageCover} alt="" />
                          <div className="w-full">
                            <p className="text-sm font-semibold">{item?.product.title}</p>
                            <p className="text-sm text-gray-400"><span className="text-black font-bold">{item?.count}</span> × {item?.price} </p>
                          </div>
                          <div className="">
                            <span className="font-bold flex flex-col text-2xl">{item?.count*item?.price} <span className="pl-1 text-gray-400 text-end text-xs">EGP</span></span>
                          </div>
                        </div>
                        ))}
                      </div>
                      <div className="flex gap-3 py-4">

                        <div className="border border-gray-200 rounded-xl shadow-md bg-white py-1  px-3 w-full">
                          <div className="flex items-center py-0 gap-2">
                          <div className="flex justify-center items-center rounded-lg text-xs bg-blue-100 text-blue-600 w-6 h-6 ">
                            <i class="fa-solid fa-location-dot"></i>
                          </div>
                          <div className="py-3">
                            <p className="text-sm font-bold">Delivery Address</p>
                          </div>
                          </div>
                          <div className="flex flex-col">
                          <p className="font-semibold py-1">{city}</p>
                          <p className="text-gray-500 py-1">{details}</p>
                          <div className="flex items-center text-sm py-1 text-gray-500">
                            <i class="fa-solid text-sm fa-phone"></i>
                            <p className="text-sm pl-1 ">{phone}</p>
                          </div>
                        </div>
                        
                          
                        </div>

                        <div className="border border-amber-200 rounded-xl shadow-md bg-amber-100 py-1  px-3 w-full">
                          <div className="flex items-center py-0 gap-2">
                          <div className="flex justify-center items-center rounded-lg text-xs bg-amber-500 text-white w-6 h-6 ">
                            <i class="fa-solid fa-clock"></i>
                          </div>
                          <div className="py-3">
                            <p className="text-sm font-bold">Order Summary</p>
                          </div>
                          </div>
                          <div className="flex flex-col gap-2">

                          
                          <div className="">
                            <div className="flex justify-between text-gray-600 font-bold text-sm">
                              <p>Subtotal</p>
                              <p>{order?.totalOrderPrice} EGP</p>
                            </div>
                          </div>
                          <div className="">
                            <div className="flex justify-between text-gray-600 font-bold text-sm">
                              <p>Shipping</p>
                              <p>Free</p>
                            </div>
                          </div>
                          <div className="">
                            <div className="flex justify-between text-black py-2 font-bold text-xl">
                              <p>Total</p>
                              <p className="text-xl">{order?.totalOrderPrice} EGP</p>
                            </div>
                          </div>
                        </div>
                          
                        </div>
                      </div>
                          </div>
                          <div>

                          </div>
                        </div>
                      )}



                  </div>
                  
                </div>
                
              )})
            ) : (
              //  لو مفيش طلبات
              <div></div>
            )}
          </div>
          
        </div>
      </section>
    </div>
  );
}