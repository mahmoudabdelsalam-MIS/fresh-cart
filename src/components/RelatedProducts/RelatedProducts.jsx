import React from 'react'  
import classes from './relatedProducts.module.css'
import axios from 'axios'
import { useState , useEffect } from 'react'
import Product from '../Product/Product'
import Loader from '../Loader/Loader'
import NextArrow from '../NextArrow/NextArrow'
import PrevArrow from '../PrevArrow/PrevArrow'
import { useParams, useSearchParams } from 'react-router-dom'
import Slider from 'react-slick'


export default function RelatedProducts() {
  const [products , setProducts] = useState([])
  const [error , setError] = useState(null)
  const [isloading , setIsLoading] = useState(false)
  const {category} = useParams() // نسحب الايدي من اللينك الي بعتناه في كومبوننت البرودكت كدا بنبعت اسم المنتج و اسم الكاتيجوري لكل منتج ي
  const Settings = {
    dots: false,
    infinite:true,
    speed:500,
    slidesToShow:4,
    slidesToScrol:1,
    arrows:true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [ //responsive to present products
    {
      breakpoint: 1024, // lg
      settings: { slidesToShow: 3 }
    },
    {
      breakpoint: 768, // md
      settings: { slidesToShow: 2 }
    },
    {
      breakpoint: 640, // sm
      settings: { slidesToShow: 1 }
    }
  ]
  }

  
  async function getRelatedProducts() {
    setIsLoading(true)
    try {
      const {data} = await axios.get(`https://ecommerce.routemisr.com/api/v1/products`)
      const result =  data.data.filter((product) => product.category._id == category) //هات بس المنتجات الي تخص الكاتيجوري الي انا واقف عليه تحديدا
      setProducts(result)//يستدعي المنتجا الي نفس الكاتيجوريز بس
      console.log(result);
      setError(null)
      console.log();
      
      
      
    } catch (error) {
      console.log(error);
      setError(error.response.data.message)
      setProducts([])
    }
    finally{
      setIsLoading(false)
    }
  }
  useEffect(()=>{
    getRelatedProducts();
  }, [])
  
  return (
<>
      <section>
        <div className="container mx-auto px-3">
            <div className='flex py-4 px-2 items-center'>
            <div className='w-2 h-9 mr-3 bg-gradient-to-b from-emerald-500 to-emerald-700 rounded-md'></div>
            <div className=' flex flex-col sm:flex-row justify-between   '>
              <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>You May Also<span className='text-emerald-600'> like</span></h2>
              </div>
              </div>
            {
              isloading ? <Loader />
              :
                error ? 
                  <div className='alert alert-error'>{error}</div>
                  : 
                  
              
              <Slider  {...Settings}>
              {products.map((product)=>(
                <div className='px-2 py-2'>
                
                  <Product key={product.id} product={product}/>
                  </div>
                  
                ))}
                </Slider>
                
            }
        </div>
      </section>
      </>
  )
}
