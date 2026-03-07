import React, { useEffect, useMemo, useState } from 'react'  
import classes from './products.module.css'
import axios from 'axios';
import useFetch from '../../hooks/useFetch';
import RecentProduct from '../RecentProduct/RecentProduct';
import PageHeader from '../PageHeader/PageHeader'
import { useParams, useSearchParams } from "react-router-dom";
import Product from '../Product/Product';
import useReactQuery from '../../hooks/useReactQuery';



export default function Products() {  

  
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("category")
  const  brandId  = searchParams.get("brand");
  const url = useMemo(() => {
    let baseUrl = "https://ecommerce.routemisr.com/api/v1/products"

    if (categoryId) {
      return `${baseUrl}?category=${categoryId}`
    } else if (brandId){
      return `${baseUrl}?brand=${brandId}`
    }
    return baseUrl
  },[categoryId, brandId]) 
  
    

   const { data, error, isLoading, isError } = useReactQuery(url)




  
  return (
    <div>
            <PageHeader
            title='All Products'
            subTitle='Explore our complete product collection'
            icon={<i class="fa-solid fa-box-open"></i>}
            colors='bg-gradient-to-br from-red-800 via-red-400 to-red-400'
            />
      <>
      <section className={classes.products}>
        <div className="container mx-auto px-3">
          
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

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-4'>

            
          {data &&
                          data.map((product) => (
                            <Product key={product.id} product={product} />
                          ))}
                          </div>
        </div>
      </section>
      </>
    </div>
  )
}
