import React, { useEffect, useState } from "react";
import classes from "./categories.module.css";
import axios from "axios";
import useFetch from "../../hooks/useFetch";
import { useQuery } from "@tanstack/react-query";
import useReactQuery from "../../hooks/useReactQuery";
import PageHeader from '../PageHeader/PageHeader'
import { motion, stagger } from "framer-motion";
import { Link } from "react-router-dom";

export default function Categories() {

 const { data, error, isLoading, isError } = useReactQuery("https://ecommerce.routemisr.com/api/v1/categories" , "categories")
  console.log("categories" , data);
  // const { data, error, isLoading, isFetching, isError } = useQuery({
  //   queryKey: "categories",
  //   queryFn: getCategories,
  // });
  // console.log('categories' ,data);

  // async function getCategories(params) {
  //   return axios.get("https://ecommerce.routemisr.com/api/v1/categories");
  // }
  //const {data , apiError , isLoading} = useFetch("https://ecommerce.routemisr.com/api/v1/categories")

  return (
    <div>
      <PageHeader
          title='All Categories'
          subTitle='Browse our wide range of product categories'
          icon={<i class="fa-solid fa-layer-group"></i>}
          colors='bg-gradient-to-br from-red-800 via-red-400 to-red-400'
          />
      <>
        <section className={`{${classes.categories}}`}>
          <div className="container py-5 mx-auto px-3">
            {isLoading &&(
              <div className="flex items-center justify-center text-center">
                <i className="fas fa-spinner fa-spin fa-10x"></i>
              </div>
            )}
            {isError &&(
              <div className="alert alert-error">
                {error?.response?.data?.message}
              </div>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
              {data
               && data.map((category)=>(
                <motion.div
                initial = {{ opacity:0}}
                whileInView={{ opacity:1}}
                transition={{duration:0.5}}
                viewport={{ once: true }}
                key={category.id} className="group py-2 overflow-hidden mb-4 gap- px-4 space-y-4 duration-300 border-2 shadow-md hover:-translate-y-3 transition-all rounded-xl group">
                
                <img className='w-full h-60  transa object-cover rounded-md mb-3' src={category.image} alt={category.name} />

                
                <p className='text-center mx-auto cursor-pointer'>{category.name}</p>
                <div className='flex justify-center items-center  text-white group-hover:text-blue-500 duration-300 translate-y-7 group-hover:translate-y-0 transition-all'>
                <Link to={`/products?category=${category._id}`} className=' text-blue-500 text-center py-2 font-bold text-xs'>View Products <i class="fa-solid fa-arrow-right"></i></Link>
                </div>
              </motion.div>
              ))}
            </div>
          </div>
        </section>
      </>
    </div>
  );
}
