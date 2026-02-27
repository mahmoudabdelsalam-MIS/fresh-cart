import React, { useEffect, useState } from 'react'  
import classes from './pageHeader.module.css'
import { Link, useLocation } from 'react-router-dom'
import useBreadcrumbs from "use-react-router-breadcrumbs";
import useReactQuery from '../../hooks/useReactQuery';

 export default function pageHeader({title , subTitle, icon , colors}) {
  const location = useLocation()
  const path = location.search.split("=")
  const path0 = path[0].substring(1)
     const { data, error, isLoading, isError } = useReactQuery("https://ecommerce.routemisr.com/api/v1/brands" , "brands")
     const brandName = data?.find(a => a._id == path[1]);  
     
     console.log();
     
     console.log(brandName);
     
  console.log(path0);
  
  console.log(location);
  
  
  return (
    <div>
      <>
      <section className={`{${classes.pageHeader}} font-exo`}>
        <div className=" ">
            <div className={`${colors}'w-full py-4 shadow-md'`}>
              <div className='p-4 px-4 text-white/70'>
                
          <span key={"home"}>
          <i class="fa-solid fa-arrow-right"></i>
          <Link className='px-1 text-sm hover:text-white transition-all' to={"/"}>
            home
          </Link>
          
          </span>

          <span key={location.path0}>
          <i class="fa-solid fa-arrow-right"></i>
          <Link className='px-1 text-sm hover:text-white transition-all' to={`/${path0}`}>
            {path0}
          </Link>
          
          </span>

        <span key={location.pathname}>
          <i class="fa-solid fa-arrow-right"></i>
          <Link className='px-1 text-sm hover:text-white transition-all' to={location.pathname}>
            {brandName?.name}
          </Link>
          
        </span>
         
      
              </div>
              <div className='flex items-center px-4'>
                <div className='p-4 w-16 h-16 text-white text-3xl bg-white/20 rounded-2xl backdrop-blur-sm flex items-center justify-center   shadow-xl ring-1 ring-white/30'>
                  {icon}
                </div>
                <div className='px-3'>
                  <h2 className='text-4xl font-extrabold   my-1 text-white'>{title}</h2>
                  <p className='text-white/80'>{subTitle}</p>
                </div>
              </div>
            </div>
            
        </div>
      </section>
      </>
    </div>
  )
}
