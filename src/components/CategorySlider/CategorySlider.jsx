import React from 'react'  
import classes from './categorySlider.module.css'
import axios from 'axios'
import { useEffect , useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Slider from "react-slick";

export default function CategorySlider() {
  
      const [categories , setCategories] = useState([])
      const [error , seError] = useState()
      const [isloading , setIsLoading] = useState(false)

      const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 7,
    slidesToScroll: 3,
  };
    
      async function getCategories() {
        setIsLoading(true)
        try {
          const {data} = await axios.get(`https://ecommerce.routemisr.com/api/v1/categories`)
          setCategories(data.data)
          console.log(data.data);
          seError(null)
          
        } catch (error) {
          seError(error.response.data.message)
          setCategories([])
        }
        finally{
          setIsLoading(false)
        }
      }
      useEffect(()=>{
        getCategories();
      }, [])

      return (
    
      <>
      <section className="py-20 p-3 font-exo">
        <div className="container mx-auto mb-5 mt-2 ">
          <div className='flex justify-between py-8 mb-4 '>

            <div className='flex justify-center items-center'>
            <div className='w-2 h-9 mr-3 bg-gradient-to-b from-emerald-500 to-emerald-700 rounded-md'></div>
            <div className=' flex flex-col sm:flex-row justify-between   '>
              <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>Shop By <span className='text-emerald-600'>Category</span></h2>
              </div>
              </div>
              <a href='/categories' className='text-emerald-600 self-end sm:self-auto hover:text-emerald-700 font-md flex items-center cursor-pointer'>View All Categories <i class="fa-solid fa-arrow-right"></i></a>
            

            </div>
              <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5  gap-6 cursor-pointer'>
                {
                categories.map((category) => (
                  <Link to={`/products?category=${category._id}`} className='flex items-center justify-center flex-col shadow-md hover:shadow-lg transition-shadow rounded-lg' key={category.id}>
                <img className={` ${classes.CategoryImage} w-20 h-20 object-fill rounded-full`} src={category.image} alt="" />
                <h2 className='mt-3'>{category.name}</h2>
                </Link>
                ))
              }
              </div>
              
              

            
        </div>
      </section>
      </>
    
  )
}
