import React, { useEffect, useState } from 'react'  
import classes from './brands.module.css'
import CallBack from '../CallBack/CallBack'
import axios from 'axios'
import useFetch from '../../hooks/useFetch'
import useReactQuery from '../../hooks/useReactQuery'
import { Link } from 'react-router-dom'
import { motion, stagger } from "framer-motion";
import PageHeader from '../PageHeader/PageHeader'

export default function Brands() {
   const { data, error, isLoading, isError } = useReactQuery("https://ecommerce.routemisr.com/api/v1/brands" , "brands")
    console.log("brands" , data);
    // console.log("dd" , brand.name);
    

    
    
  // const {data , apiError , isLoading} = useFetch("https://ecommerce.routemisr.com/api/v1/brands")
  return (
     
    <div>
      <PageHeader
      title={"All Brands"}
      subTitle='Shop from your favorite brands'
      icon={<i class="fa-solid fa-tag"></i>}
      colors='bg-gradient-to-br from-violet-600 via-purple-500 to-purple-400'
      />

      <section className={`{${classes.brands}}`}>
        
        <div className="container py-5  mx-auto px-3">
          
            {isLoading && (
              <div className="flex items-center justify-center text-center">
                <i className="fas fa-spinner fa-spin fa-10x"></i>
              </div>
            )}
            {isError && (
              <div className="alert alert-error">
                {error?.response?.data?.message}
              </div>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {data &&
              data.map((brand) => (



              <motion.div
                    initial = {{ opacity:0}}
                    whileInView={{ opacity:1}}
                    transition={{duration:0.8}}
                    viewport={{ once: true }}
              key={brand.id} className="group overflow-hidden mb-4 gap- px-4 space-y-4 duration-300 border-2 shadow-md hover:-translate-y-3 transition-all rounded-xl group">
                
                <img className='w-full h-40  object-cover rounded-md mb-3' src={brand.image} alt={brand.name} />

                
                <p className='text-center mx-auto cursor-pointer'></p>
                <div className='flex justify-center items-center  text-white group-hover:text-blue-500 duration-300 translate-y-7 group-hover:translate-y-0 transition-all'>
                <Link to={`/products?brand=${brand._id}`}  className=' text-blue-500 text-center py-2 font-bold text-xs'>View Products <i class="fa-solid fa-arrow-right"></i></Link>
                </div>
              </motion.div>



                ))}
            
        </div>
        </div>
      </section>

    </div>
  )
}
