import React from 'react'  
import classes from './features.module.css'

export default function features() {
  return (
    <div>
      <>
      <section className={`{${classes.features}}`}>
        <div className=" px-4 py-6 bg-green-50 border-y border-green-100 shadow-xl">
            <div className='grid grid-cols-2 lg:grid-cols-4 sm:gap-y-3 font-exo'>
              <div className=' flex justify-center items-center gap-2 '>
                <div className='flex justify-center items-center p-2 h-12 w-12  rounded-xl bg-green-100'>
                  <i class="fa-solid text-lg text-green-400 fa-truck"></i>
                </div>
                <div className='flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>Free Shipping</h4>
                  <p className='font-light  text-xs text-gray-400'>o orders over 500 EGP</p>
                </div>
              </div>
            <div className=' flex justify-center items-center gap-2'>
                <div className='flex justify-center items-center p-2 h-12 w-12  rounded-xl bg-green-100'>
                  <i class="fa-solid text-lg text-green-400 fa-rotate-left"></i>
                </div>
                <div className='flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>Easy Returns</h4>
                  <p className='font-light  text-xs text-gray-400'>14-day return policy</p>
                </div>
              </div>
              <div className=' flex justify-center items-center gap-2'>
                <div className='flex justify-center items-center p-2 h-12 w-12  rounded-xl bg-green-100'>
                  <i class="fa-solid text-lg text-green-400 fa-shield-halved"></i>
                </div>
                <div className='flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>Secure Payment</h4>
                  <p className='font-light  text-xs text-gray-400'>100% secure checkout</p>
                </div>
              </div>
              <div className=' flex justify-center items-center gap-2'>
                <div className='flex justify-center items-center p-2 h-12 w-12  rounded-xl bg-green-100'>
                  <i class="fa-solid text-lg text-green-400 fa-headset"></i>
                </div>
                <div className=' flex flex-col items-start justify-center'>
                  <h4 className='font-bold'>24/7 Support</h4>
                  <p className='font-light  text-xs text-gray-400'>Contact us anytime</p>
                </div>
              </div>
            </div>
            
        </div>
      </section>
      </>
    </div>
  )
}
