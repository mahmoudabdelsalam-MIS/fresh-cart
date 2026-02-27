import React from 'react'  
import classes from './cardsHome.module.css'
import { motion, stagger } from "framer-motion";

export default function cardsHome() {
  return (
    <div>
      <>
      <section className={`{${classes.cardsHome}} font-exo`}>
        <div className="container mx-auto px-4 my-10">
            <div className='grid md:grid-cols-2 gap-8'>
              <motion.div
              initial={{opacity:0 , x:-24}}
              whileInView={{opacity:1 , x:0}}
              transition={{duration:1}}
              className='relative overflow-hidden bg-gradient-to-br from-emerald-500 to-emerald-700 p-8 rounded-2xl text-white '>
                <div className='inline-flex justify-center items-center bg-white/20 py-1 px-3 text-sm rounded-full'>
                  <span className='mr-1'>🔥</span>
                  <p>Deal of the Day</p>
                </div>
                <div>
                  <h3 className='text-2xl md:text-3xl font-extrabold my-2'>Fresh Organic Fruits</h3>
                  <p className='text-white/80 mb-3'>Get up to 40% off on selected organic fruits</p>
                </div>
                <div className='flex  items-center gap-4'>
                  <div>
                    <h4 className='text-3xl font-bold'>40% OFF</h4>
                  </div>
                  <div>
                    <p className='text-sm text-white/70 text-bold'>Use code: <span className='text-white font-bold text-center'>ORGANIC40</span></p>
                  </div>
                </div>
                <div>
                  <a className='btn rounded-full font-bold px-4 py-2.5 hover:bg-white/70 shadow-md mt-4 hover:shadow-lg hover:text-emerald-500 bg-white text-emerald-600 ' href="">Shop Now <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className='absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2'>

                </div>
                <div className='absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2'>

                </div>
              </motion.div>




              <motion.div 
              initial={{opacity:0 , x:24}}
              whileInView={{opacity:1 , x:0}}
              transition={{duration:1}}
              className='relative overflow-hidden bg-gradient-to-br from-yellow-400 to-rose-500 p-8 rounded-2xl text-white '>
                <div className='inline-flex justify-center items-center bg-white/20 py-1 px-3 text-sm rounded-full'>
                  <span className='mr-1'>✨</span>
                  <p>New Arrivals</p>
                </div>
                <div>
                  <h3 className='text-2xl md:text-3xl font-extrabold my-2'>Exotic Vegetables</h3>
                  <p className='text-white/80 mb-3'>Discover our latest collection of premium vegetables</p>
                </div>
                <div className='flex  items-center gap-4'>
                  <div>
                    <h4 className='text-3xl font-bold'>25% OFF</h4>
                  </div>
                  <div>
                    <p className='text-sm text-white/70 text-bold'>Use code: <span className='text-white font-bold text-center'>FRESH25</span></p>
                  </div>
                </div>
                <div>
                  <a className='btn rounded-full font-bold px-4 py-2.5 hover:bg-white/70 shadow-md mt-4 hover:shadow-lg hover:text-emerald-500 bg-white text-emerald-600 ' href="">Explore Now <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className='absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2'>

                </div>
                <div className='absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2'>

                </div>
              </motion.div>
              
            </div>
            
        </div>
      </section>
      </>
    </div>
  )
}
