import React, { useEffect, useState } from "react";
import classes from "./recentProduct.module.css";
import axios from "axios";
import Loader from "../Loader/Loader";
import Product from "../Product/Product";
import { useQuery } from "@tanstack/react-query";
import useReactQuery from "../../hooks/useReactQuery";
import { Link } from "react-router-dom";


export default function RecentProduct() {

  const { data, error, isLoading, isError } = useReactQuery("https://ecommerce.routemisr.com/api/v1/products" , "RecentProducts")
  console.log("products" , data);

  // const { data, error, isError, isLoading, isFetching } = useQuery({
  //   queryKey: "RecentProducts",
  //   queryFn: getRecentProducts,
  // });
  
  // async function getRecentProducts() {
  //   return axios.get("https://ecommerce.routemisr.com/api/v1/products");
  // }

  return (
    <div>
      <>
        <section>
          <div className="container mx-auto px-3">
            <div className='flex justify-between py-8 mb-4 '>

            <div className='flex justify-center items-center'>
            <div className='w-2 h-9 mr-3 bg-gradient-to-b from-emerald-500 to-emerald-700 rounded-md'></div>
            <div className=' flex flex-col sm:flex-row justify-between   '>
              <h2 className='text-2xl md:text-3xl font-bold text-gray-800'><span className='text-emerald-600'>Featured Products</span></h2>
              </div>
              </div>
            

            </div>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
              {data &&
                data.map((product) => (
                  <Product key={product.id} product={product} />
                ))}
            </div>
          </div>
        </section>
      </>
    </div>
  );
}
