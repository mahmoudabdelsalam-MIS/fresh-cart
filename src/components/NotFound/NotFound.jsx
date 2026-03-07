import React from 'react'  
import classes from './notFound.module.css'
import { Link, useNavigate } from 'react-router-dom'

export default function notFound() {
  const navigate = useNavigate() //أللينك الحالي 

  const goBack = () =>{ // اللينك الحالي ناقص واحد يعني ارجع صفحه ورا يعني الصفحه الي فاتت
    navigate(-1)
  }

  return (
    <div>
      <>
      <section className={`{${classes.notFound}}`}>
        <div className="py-5 px-3">
            <div className=' flex justify-center items-center py-4'>
              <div className='relative text-orange-500 w-56 h-32 p rounded-lg bg-gradient-to-tl from-red-100/50   to-orange-50 shadow-md border-1 border-orange-200 flex justify-center items-center'>
                <i class="fa-solid text-7xl fa-cart-shopping"></i>
              </div>
              </div>
              <div className=' bg-white rounded-md flex flex-col items-center justify-center'>
                <p className='text-5xl font-extrabold text-center py-4'>Oops! Nothing Here</p>
                <p className='text-2xl font-bold text-gray-400'>Looks like this page went out of stock! Don't worry, there's plenty more fresh content to explore.</p>
              </div>    
              <div className='flex justify-center items-center py-4'>
                <Link to={"/"} className='btn group py-3 px-10 rounded-lg bg-orange-500 hover:bg-orange-600 mx-6 transition-all hover:scale-105 text-white font-bold'> <i class="fa-solid group-hover:-translate-y-1 transition-all pr-6 fa-house"></i>  Go To HomePage</Link>
                <Link onClick={goBack} className='btn group py-3 px-10 rounded-lg bg-black border-1 hover:bg-gray-200 transition-all hover:scale-105 text-white font-bold'> <i class="fa-solid group-hover:-translate-x-1 transition-all fa-arrow-left"></i>  Go Back</Link>

              </div>
            
        </div>
      </section>
      </>
    </div>
  )
}
