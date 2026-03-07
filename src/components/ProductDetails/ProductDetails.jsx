import React, { useContext } from 'react'  
import classes from './productDetails.module.css'
import  axios  from 'axios'
import { useState , useEffect } from 'react'
import Loader from '../Loader/Loader'
import { data, Link, useParams } from 'react-router-dom'
import RelatedProducts from "../RelatedProducts/RelatedProducts"
import Slider from "react-slick";
import { CartContext } from '../../context/CartContext'
import { toast } from 'react-toastify'
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle , HiOutlineShoppingCart } from "react-icons/hi";
import Rating from 'react-rating';
import { FaStar, FaRegStar, FaStarHalfAlt } from 'react-icons/fa';
import { CiDeliveryTruck , CiChat1 } from 'react-icons/ci';
import { Progress } from "flowbite-react";
import { MdDashboard } from "react-icons/md";
import Products from '../Products/Products'
import { WishListContext } from '../../context/WishListContext'
import { motion, stagger } from "framer-motion";


export default function ProductDetails() {
  const {addToCart} = useContext(CartContext) 
  const {addToWishList ,removeFromWish , wishList } = useContext(WishListContext)
  const [productDetails , setProductsDetails] = useState({})
  const isInWishList = Array.isArray(wishList) &&
  wishList.some(item => item._id === productDetails._id);
  const [error , seError] = useState()
  const [isloading , setIsLoading] = useState(false)

    const [mainImage, setMainImage] = useState(
    productDetails?.images?.[0]
  );


  const {id} = useParams()

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const settings2 = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
  }



  async function getProductDetails(id) {
    setIsLoading(true)
    try {
      const {data} = await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
      setProductsDetails(data.data)
      console.log(data.data);
      seError(null)
      
    } catch (error) {
      seError(error.response.data.message)
      setProductsDetails([])
    }
    finally{
      setIsLoading(false)
    }
  }

    async function addProductToCart(productId) {
    const res = await addToCart(productId)
    if (res.status === "success") {
          toast("product added succesfully")
        }else{
          toast("error to add product")
        }
  }
  
  useEffect(()=>{
    getProductDetails(id);
  }, [id])

  useEffect(() => {
    if (productDetails) {
      document.title = productDetails.title
    }
    } , [productDetails])

    useEffect(() => {
  if (productDetails?.images?.length > 0) {
    setMainImage(productDetails.images[0]);
  }
}, [productDetails]);


  return (
      <>
      <section className='py-20 font-exo'>
      <div className="container mx-auto">
        
        {
          isloading ? 
          <Loader/>
          :
          error ? <div className="alert alert-error">{error}</div>
          :
        <>
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          <motion.div 
          initial={{opacity:0 , x:-20}}
          whileInView={{opacity:1 , x:0}}
          transition={{duration:0.5}}
          viewport={{ once: true }}
          className="w-full lg:w-1/4 border p-4 rounded-xl border-white/20 shadow-sm lg:sticky top-4 ">
            <div className="mb-4">
        <img
          src={mainImage}
          alt="main"
          className="w-full h-96 object-cover rounded-lg"
        />
      </div>
            <div className=''>
              <Slider {...settings2}>
                { data &&
                  productDetails?.images?.map((img , index) =>(
                    <div className='px-2 py-2' key={index}>
                      <img
                      onClick={() => setMainImage(img)}
                      className='h-24 w-full object-cover rounded-lg' src={img} alt="" />
                    </div>
                  ))
                }
              </Slider>
            </div>
          </motion.div>
          <motion.div 
          initial={{opacity:0 , x:20}}
          whileInView={{opacity:1 , x:0}}
          transition={{duration:0.5}}
          viewport={{ once: true }}
          className='w-full lg:w-3/4 shadow-sm rounded-xl p-6'>
            
              <div className='flex flex-wrap items-center gap-3'>
              <p className='px-3 py-1.5 text-sm text-emerald-800 rounded-full bg-emerald-100 hover:bg-emerald-200 transition-all'>{productDetails?.category?.name}</p>
              <p className='px-3 py-1.5 text-sm text-emerald-800 rounded-full bg-gray-100 hover:bg-gray-200 transition-all'>{productDetails?.brand?.name}</p>
            </div>
              <h1 className='text-3xl font-extrabold py-3'>{productDetails.title}</h1>
              <div className='flex flex-wrap items-center'>
                <p></p>
                <p>{productDetails?.ratingsAverage} (<span>{productDetails?.ratingsQuantity} reviews</span>) </p>
              </div>
              <div>
                <p className='text-3xl font-extrabold py-3'>{productDetails?.price} EGP</p>
              </div>
              <div className='flex items-center mb-6 '>
                {productDetails?.quantity > 0 ? (  
                  <span className='px-3 py-1.5 text-sm text-emerald-800 rounded-full bg-emerald-100 transition-all'> <span className='h-2 w-2 rounded-full bg-green-500'></span> In Stock</span>
                 ):(
                 <span className='px-3 py-1.5 text-sm text-emerald-800 rounded-full bg-emerald-100 transition-all'> <span className='h-2 w-2 rounded-full bg-green-500'></span> No Stock</span>
                 )}
                
              </div>
              <hr className=' text-gray-300 py-2' />
              <p>{productDetails?.description}</p>
              <div>

                 <p className='text-sm font-bold py-3'>quantity : {productDetails.quantity} Available</p>
                 


              </div>
              <div className='flex items-center gap-2'>
                  <button onClick={() => addProductToCart(productDetails.id)} className='bg-orange-400 text-white px-4 py-3 mt-8 rounded-2xl font-bold hover:bg-orange-500 transition-all w-full shadow-md'><i class="fa-solid mr-2 fa-cart-arrow-down"></i>Add To Cart</button>
                  <button onClick={() => addProductToCart(productDetails.id)} className='bg-gray-900 text-white px-4 py-3 mt-8 rounded-2xl font-bold hover:bg-gray-800 transition-all w-full shadow-md'><i class="fa-solid mr-2 fa-bolt"></i>Buy Now</button>
              </div>
              
              <div className='flex items-center gap-2 py-3'>
                <button
                  onClick={()=> isInWishList ? removeFromWish(productDetails._id) : addToWishList(productDetails._id)}
                  className={`${isInWishList && "text-red-600 bg-red-50 border-red-200"} flex items-center gap-2 justify-center py-2.5 border-2 hover:border-orange-400 transition-all rounded-2xl w-full `}>
                  <i class={`fa-heart ${isInWishList ? "fa-solid text-red-500" : "fa-regular"} text-lg `}></i>
                  <p className='font-bold'>Add To Wishlist</p>
                </button>
                <button className='flex items-center gap-2 justify-center py-3 px-3 border-2 hover:border-orange-400 transition-all rounded-2xl  '>
                  <i class="fa-solid fa-share-nodes"></i>
                </button>

              </div>
              <hr className=' text-gray-300 py-2'/>



              <div className='flex justify-center items-center'>
                <div className='mx-auto flex items-center gap-2'>
                <div className='flex justify-center items-center p-2 h-10 w-10  rounded-full bg-orange-400'>
                  <i class="fa-solid text-lg text-white fa-arrow-rotate-left"></i>
                </div>
                <div className='flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>30 Days Return</h4>
                  <p className='font-light  text-xs text-gray-400'>Money back</p>
                </div>
              </div>
              <div className='mx-auto flex items-center gap-2'>
                <div className='flex justify-center items-center p-2 h-10 w-10  rounded-full bg-orange-400'>
                  <i class="fa-solid text-lg text-white fa-truck-fast"></i>
                </div>
                <div className='flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>Free Delivery</h4>
                  <p className='font-light  text-xs text-gray-400'>Orders over 500 EGP</p>
                </div>
              </div>
              <div className='mx-auto flex items-center gap-2'>
                <div className='flex justify-center items-center p-2 h-10 w-10  rounded-full bg-orange-400'>
                  <i class="fa-solid text-lg text-white fa-shield-halved"></i>
                </div>
                <div className='flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>Secure Payment</h4>
                  <p className='font-light  text-xs text-gray-400'>100% Protected</p>
                </div>
              </div>
              </div>
          </motion.div>
        </div>
        <div className='py-10 px-1'>

        
        <Tabs className="  shadow-sm rounded-xl" aria-label="Default tabs" variant="default">
      <TabItem active title="Product Details" icon={HiOutlineShoppingCart}>
        <div className='px-4'>
        <h4 className='text-lg font-bold'>About this Product</h4>
        <p className='pt-2'>{productDetails?.description}</p>
        </div>
        <div className='px-4 py-6 grid grid-cols-1 md:grid-cols-2 gap-4'>
          <div className='bg-gray-50 p-4 rounded-xl w-full'>
          <h4 className='pb-2 font-bold'>Product Information</h4>
          <div className='flex justify-between items-center py-1'>
            <span className='text-gray-500'>Category</span>
            <span className='text-gray-900'>{productDetails?.category?.name}</span>
          </div>
          <div className='flex justify-between items-center py-1'>
            <span className='text-gray-500'>SubCategory</span>
            <span className='text-gray-900'>{productDetails?.subcategory?.name}</span>
          </div>
          <div className='flex justify-between items-center py-1'>
            <span className='text-gray-500'>Brand</span>
            <span className='text-gray-900'>{productDetails?.brand?.name}</span>
          </div>
          
          </div>
          <div className='bg-gray-50 p-4 rounded-xl w-full'>
          <h4 className='pb-2 font-bold'>Key Features</h4>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-gray-500'>Premium Quality Product</span>
            
          </div>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-gray-500'>100% Authentic Guarantee</span>
            
          </div>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-gray-500'>Fast & Secure Packaging</span>
            
          </div>
          
          </div>
          
        </div>
      </TabItem>
      <TabItem title="Reviews" icon={CiChat1 }>
        <div className='flex flex-wrap items-center'>
          <div className='w-1/5 flex flex-col items-center justify-center'>
            <h4 className='text-5xl text-center font-bold'>{productDetails?.ratingsAverage}</h4>
            <Rating
  readonly
  initialRating={productDetails?.ratingsAverage}
  className='pt-3'
  emptySymbol={<FaRegStar color="white" />}
  fullSymbol={<FaStar color="gold" />}
  halfSymbol={<FaStarHalfAlt color="gold" />}
/>
            <p className='text-gray-500 pt-2'>Based On {productDetails?.ratingsQuantity} reviews</p>
          </div>
          <div className='w-4/5 rounded-full '>
              <Progress color='yellow' progress={(productDetails?.ratingsAverage / 5) * 100} />
              
          </div>
        </div>
        
      </TabItem>

      <TabItem title="Shipping & Returns" icon={CiDeliveryTruck}>
        <div className='grid grid-cols-1 md:grid-cols-2 p-3 gap-8'>
          <div className=''>
          <div className='bg-orange-50 p-4 rounded-xl w-full'>
            <div className='flex items-center pb-2'>

            
            <div className='rounded-full w-12 h-12 flex items-center justify-center  bg-orange-400'>
              <i class="fa-solid text-lg  text-white fa-truck"></i>
            </div>
          <h4 className='pl-2 font-bold'>Shipping Information</h4>
          </div>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-black'>Free shipping on orders over $50</span>
            
          </div>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-black'>Standard delivery: 3-5 business days</span>
            
          </div>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-black'>Express delivery available (1-2 business days)</span>
          </div>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-black'>Track your order in real-time</span>
            
          </div>
          
          </div>
          </div>
          <div className=''>
          <div className='bg-orange-50 p-4 rounded-xl w-full'>
            <div className='flex items-center pb-2'>

            
            <div className='rounded-full w-12 h-12 flex items-center justify-center  bg-orange-400'>
              <i class="fa-solid text-lg  text-white fa-rotate-left"></i>
            </div>
          <h4 className='pl-2 font-bold'>Returns & Refunds</h4>
          </div>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-black'>30-day hassle-free returns</span>
            
          </div>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-black'>Full refund or exchange available</span>
            
          </div>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-black'>Free return shipping on defective itemsEasy online return process</span>
          </div>
          <div className=' py-1'>
            <i class="fa-solid pr-4 text-yellow-400 fa-check"></i>
            <span className='text-black'>Easy online return process</span>
            
          </div>
          
          </div>
          </div>
        </div>
        <div className='px-3'>
        <div className='flex bg-gray-50 rounded-xl py-4 px-3 mt-4'>
          <div className='w-14 h-14 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center'>
            <i class="fa-solid text-2xl fa-shield-halved"></i>
          </div>
          <div className='pl-3'>
            <h5 className='text-lg font-bold'>Buyer Protection Guarantee</h5>
            <p className='text-gray-400'>Get a full refund if your order doesn't arrive or isn't as described. We ensure your shopping experience is safe and secure.</p>
          </div>
        </div>
        </div>
      </TabItem>
      </Tabs>
      </div>
      </>
        }
      </div>
      </section>

      <RelatedProducts />
      </>
    
  )
}
