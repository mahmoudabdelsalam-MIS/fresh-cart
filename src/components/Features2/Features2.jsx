import React from 'react'  
import classes from './features2.module.css'
import { motion, stagger } from "framer-motion";

export default function features2() {
  const container = {
    hidden:{},
    show:{
      transition:{
        staggerChildren: 0.3
      }
    }
  }
  const item ={
    hidden:{opacity:0 , y:40},
    show:{opacity:1 , y:0,
      transition: { duration: 0.8 }
    },
     

  }
  return (
    <div>
      <>
      <section className={`{${classes.features2}} py-8`}>
        <div className="container mx-auto px-4 py-6 bg-gray-50 border-y border-green-100">
            <motion.div variants={container} initial={"hidden"} whileInView={"show"} className='grid md:grid-cols-2 lg:grid-cols-4 font-exo gap-4'>
              <motion.div variants={item} className='p-3 flex items-center bg-white rounded-xl  shadow-md hover:shadow-lg transition-shadow duration-300 gap-2'>
                <div className='flex justify-center items-center p-2 h-12 w-12 rounded-full bg-blue-100'>
                  <i class="fa-solid text-lg text-blue-500 fa-truck"></i>
                </div>
                <div className='flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>Free Shipping</h4>
                  <p className='font-light  text-xs text-gray-400'>On orders over 500 EGP</p>
                </div>
              </motion.div>
            <motion.div variants={item} className='p-3 flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 gap-2'>
                <div className='flex justify-center items-center p-2 h-12 w-12  rounded-full bg-gray-100'>
                  <i class="fa-solid text-xl text-teal-500 fa-shield-halved"></i>
                </div>
                <div className='flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>Secure Payment</h4>
                  <p className='font-light  text-xs text-gray-400'>100% secure transactions</p>
                </div>
              </motion.div>
              <motion.div variants={item} className='p-3 flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 gap-2'>
                <div className='flex justify-center items-center p-2 h-12 w-12  rounded-full bg-green-100'>
                  <i class="fa-solid text-lg text-gray-500 fa-rotate-left"></i>
                </div>
                <div className='flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>Easy Returns</h4>
                  <p className='font-light  text-xs text-gray-400'>14-day return policy</p>
                </div>
              </motion.div>
              <motion.div variants={item} className='p-3 flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 gap-2'>
                <div className='flex justify-center items-center p-2 h-12 w-12  rounded-full bg-blue-100'>
                  <i class="fa-solid text-lg text-blue-400 fa-headset"></i>
                </div>
                <div className=' flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>27/7 Support</h4>
                  <p className='font-light  text-xs text-gray-400'>Dedicated support team</p>
                </div>
              </motion.div>
            </motion.div>
            
        </div>
      </section>
      </>
    </div>
  )
}
