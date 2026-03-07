import React, { useState } from 'react'  
import classes from './product.module.css'
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import {CartContext} from '../../context/CartContext'
import { toast } from 'react-toastify'
import Rating from 'react-rating';
import { FaStar, FaRegStar, FaStarHalfAlt } from 'react-icons/fa';
import { WishListContext } from '../../context/WishListContext'
import { motion, stagger } from "framer-motion";
import wishList from '../WishList/WishList'

export default function Product({product}) {
  const {addToCart} = useContext(CartContext);
  const {addToWishList ,removeFromWish , wishList } = useContext(WishListContext)
  const isInWishList = Array.isArray(wishList) &&
  wishList.some(item => item._id === product._id);//بيقارن ايدي المنتج الي دوست عليه ب ايدي المنتجات الي ف الوش ليست لو الاتنين بيساوو بعض يبقا المنتج موجود يبقا ترو يبقا استخدم فانكشن الحذف اما لو رجع فولس يبقا مش موجود و شغل الفانكشن الي تضيفه للوش كارت و علي اساسه بردو هتستخدمه في لون القلب علي المنتج
  const [loading , setLoading] = useState(false)
  const [success , SetSuccess] = useState(false)


  const handleSubmit = async (e) => {
    e.preventDeafult()
    setLoading(true)
    SetSuccess(false)
  }




  async function addProductToCart(productId) {
      setLoading(true)
      SetSuccess(false)
    const res = await addToCart(productId)
    if (res.status === "success") {
    setTimeout(() => {
      setLoading(false)
      SetSuccess(true)
    setTimeout(() => {
      SetSuccess(false)
    }, 1000);
    }, 500);

    }else{
    setLoading(false)
    }
  }
  return (
    
      
      <motion.div
      initial = {{ opacity:0}}
      whileInView={{ opacity:1}}
      transition={{duration:0.5}}
      viewport={{ once: true }}
      className="relative mb-4 py-4 px-4 border  duration-300 hover:shadow-xl hover:-translate-y-2 duration-00 transition-all rounded-2xl group">
      <div className=' '>
        <img className='mb-3 w-full h-60 object-contain bg-white' src={product.imageCover} alt="" />
        <div className='absolute flex flex-col items-center gap-2 top-0 right-0 p-2'>
          
            <button
            onClick={()=>isInWishList ? removeFromWish(product._id) : addToWishList(product._id)}
            className='w-8 h-8 text-gray-600 bg-white shadow-md hover:text-red-500 transition-all rounded-full'><i class={`fa-heart text-lg ${isInWishList ? "fa-solid text-red-500" : "fa-regular"}`}></i></button>
            <button className='w-8 h-8 text-gray-600 bg-white shadow-md hover:text-red-500 transition-all rounded-full'><i class="fa-solid fa-arrow-rotate-right"></i></button>
            <div className='w-8 h-8 text-center text-gray-600 bg-white shadow-md hover:text-red-500 transition-all rounded-full'>
            <Link to={`/product-details/${product.id}/${product.category._id}`} className='flex justify-center'><i class="fa-regular text-xl fa-eye"></i></Link>
            </div>
            
          
        </div>
      </div>
      
                    <span className=' text-green-500 text-sm'>{product.category.name}</span>
                    <Link to={`/product-details/${product.id}/${product.category._id}`}>
                    <h2 className='text-lg font-semibold truncate '>{product.title}</h2>
                    </Link>
                    <div className=' justify-between text-gray-500 font-light'>
                      
                      <div className='flex items-center '>
                      <Rating
                        readonly
                        initialRating={product?.ratingsAverage}
                        className='py-1'
                        emptySymbol={<FaRegStar color="white" />}
                        fullSymbol={<FaStar color="gold" />}
                        halfSymbol={<FaStarHalfAlt color="gold" />}
                      />
                      <span className='pb-1 pr-2'>{product.ratingsAverage}</span>
                      </div>
                      <div className='flex justify-between items-center '>
                        
                        
                        <span className='font-bold text-lg text-black'>{product.price} EGP</span>
                        <button 
                          onSubmit={handleSubmit}
                          disabled={loading}
                          onClick={() => addProductToCart(product.id)}
                          className={`flex ${loading ? "bg-gray-400" : success ? "bg-yellow-400" :"bg-blue-500 hover:bg-blue-600 transition-all"}  justify-center items-center w-10 h-10 text-white bg-blue-500   rounded-full `}
                          type='button'>
                          {loading ?(
                          <i className="fa-solid fa-spinner fa-spin"></i>
                          ) : success ?(
                            <i className="fa-solid fa-check"></i>
                          ) : (
                            <i className="fa-solid fa-plus"></i>
                          )}
                          </button>

                      </div>
                    </div>

                    
      </motion.div>
      
    
  )
}
