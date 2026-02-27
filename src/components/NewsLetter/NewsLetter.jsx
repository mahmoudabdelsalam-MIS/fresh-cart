import React, { useState } from 'react'  
import classes from './newsLetter.module.css'
import { motion, stagger } from "framer-motion";

export default function newsLetter() {
  const[btnText , setBtnText] = useState("Subscribe")
  const[email , setEmail] = useState("")
  const [hideIcon, setHideIcon] = useState(false);

  const handleSubmit = (e)=>{
    e.preventDefault()
    setBtnText(" You are In! ✨ ")
    setHideIcon(true)
    
    setTimeout(() => {
      setBtnText("Subscribe")
      setEmail("")
      setHideIcon(false)
    }, 2000);
  }
  return (
    <div>
      <>
      <section className={`{${classes.newsLetter}} font-exo`}>
        <div className="container mx-auto px-3 mt-16  ">
            <div className='relative'>
              <motion.div
              initial={{y:0 , opacity:0}}
              whileInView={{y:-80, opacity:1}}
              transition={{duration:0.7}}
               className='bg-gradient-to-br from-emerald-50 to-teal-50 rounded-[2.5rem] border border-emerald-100/50 shadow-2xl  shadow-emerald-500/10 overflow-hidden'>
                <div className='relative grid grid-cols-1 md:rid-cols-2 lg:grid-cols-5 sm:gap-y-8 lg:gap-8 p-8 lg:p-14 '>
                  <div className='col-span-3'>
                    <div className='flex items-center'>
                      <div className='flex justify-center items-center w-14 h-14 shadow-md rounded-2xl p-3 bg-gradient-to-tr from-emerald-200 to-teal-500'>
                      <i class="fa-solid text-white text-2xl fa-envelope"></i>
                    </div>
                    <div className='ml-4'>
                      <h3 className=' text-md text-emerald-600 font-semibold uppercase '>Newsletter</h3>
                      <p className='text-sm text-gray-500'>50,000+ subscribers</p>
                    </div>
                    </div>
                    <div className=''>
                    <h2 className='text-3xl lg:text-4xl text-gray-900 font-bold my-4'>Get the Freshest Updates <span className='text-emerald-600'>Delivered Free</span></h2>
                    <p className='text-gray-500 text-lg'>Weekly recipes, seasonal offers & exclusive member perks.</p>
                    </div>
                    <div className='flex flex-wrap my-4 gap-8'>
                      <div className='flex items-center backdrop-blur-sm bg-white/80 border border-emerald-100 shadow-sm gap-2.5 px-4 py-2.5 rounded-full'>
                        <div className='flex justify-center items-center mr-1 w-7 h-7 p-2 bg-emerald-100 rounded-full'>
                          <i class="fa-solid fa-leaf"></i>
                        </div>
                        <p>Fresh Picks Weekly</p>
                      </div>
                      <div className='flex items-center backdrop-blur-sm bg-white/80 border border-emerald-100 shadow-sm gap-2.5 px-4 py-2.5 rounded-full'>
                        <div className='flex justify-center items-center mr-1 w-7 h-7 p-2 bg-emerald-100 rounded-full'>
                          <i class="fa-solid fa-truck"></i>
                        </div>
                        <p>Free Delivery Codes</p>
                      </div>
                      <div className='flex items-center backdrop-blur-sm bg-white/80 border border-emerald-100 shadow-sm gap-2.5 px-4 py-2.5 rounded-full'>
                        <div className='flex justify-center items-center mr-1 w-7 h-7 p-2 bg-emerald-100 rounded-full'>
                          <i class="fa-solid fa-tag"></i>
                        </div>
                        <p>Members-Only Deals</p>
                      </div>
                    </div>
                    <form onSubmit={handleSubmit} action="">
                    <div className='flex'>
                      <input className='w-full py-3 pl-5  bg-white rounded-2xl shadow-sm border-2 border-gray-200' onChange={(e) => setEmail(e.target.value)} value={email} required placeholder='you@example.com' type="email" name="" id="" />
                      <button type='submit' href="" className='btn flex-shrink-0 w-46 font-bold text-white flex justify-center items-center rounded-2xl bg-gradient-to-tr from-emerald-200 to-teal-500 border-none hover:scale-105 transition-all group duration-300 hover:bg-white/70 px-4 ml-3  shadow-md'> 
                      {btnText}
                      {!hideIcon &&(
                         <i class="fa-solid ml-3 group-hover:translate-x-1 transition-all fa-arrow-right"></i>
                      )}
                       </button>
                    </div>
                    </form>
                    <p className='text-xs mt-2 text-gray-400'>✨ Unsubscribe anytime. No spam, ever.</p>
                  </div>
                  <div className='lg:col-span-2 lg:border-l lg:border-emerald-100 lg:pl-8'>
                      <div className='h-full flex flex-col justify-center'>
                        <div className='bg-gray-900 to-gray-800 p-4 rounded-3xl text-white relative overflow-hidden'>
                          <div className='inline-block text-emerald-400 font-semibold bg-emerald-500/20 px-3 py-1.5 rounded-full border-1 border-emerald-500/70'>
                            <p className='text-xs'>📱 MOBILE APP</p>
                          </div>
                          <div className=''>
                            <h3 className='text-xl lg:text-2xl font-bold my-3'>Shop Faster on Our App</h3>
                            <p className='text-gray-400 text-sm my-3'>Get app-exclusive deals & 15% off your first order.</p>
                          </div>
                          <div className=' flex items-center bg-white/10  backdrop-blur-sm hover:bg-white/15 rounded-xl gap-2.5 my-3 hover:scale-[1.02] transition-all px-3 py-3 cursor-pointer'>
                            <div className=''>
                              <i class="fa-brands text-xl text-white fa-apple"></i>
                            </div>
                            <div>
                              <h5 className='text-gray-400 text-[10px]'>DOWNLOAD ON</h5>
                              <p className='text-white font-semibold text-sm'>App Store</p>
                            </div>
                            <div>

                            </div>
                          </div>
                          <div className=' flex items-center bg-white/10  hover:bg-white/15 rounded-xl gap-2.5 hover:scale-[1.02] transition-all px-3 py-3 cursor-pointer'>
                            <div className=''>
                              <i class="fa-brands text-xl text-white fa-google-play"></i>
                            </div>
                            <div>
                              <h5 className='text-gray-400 text-[10px]'>GET IT NOW</h5>
                              <p className='text-white font-semibold text-sm'>Google Play</p>
                            </div>
                          </div>
                          <div className='flex items-center gap-2 p-2 mt-3 '>
                          <div className=''>
                            <p className='text-yellow-300'>★★★★★</p>
                          </div>
                          <div>
                            <p className='text-gray-400 text-sm font-semibold'>4.9 • 100K+ downloads</p>
                          </div>
                          <div className='absolute top-0 right-0 rounded-full w-24 h-24 blur-2xl bg-emerald-500/20 '></div>
                          <div className='absolute down-0 left-0 rounded-full w-24 h-24 blur-2xl bg-emerald-500/20 '></div>
                          </div>
                        </div>
                      </div>
                  </div>
                  
                </div>
              </motion.div>
            </div>
            
        </div>
      </section>
      </>
    </div>
  )
}
