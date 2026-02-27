import React from 'react'  
import classes from './cardTerms.module.css'

export default function cardTerms() {
  return (
    <div>
      <>
      <section className={`{${classes.cardTerms}}`}>
        <div className='group bg-white border-1 border-gray-200 hover:shadow-lg  transition-all rounded-2xl shadow-md p-6' >

            <div className='flex gap-3'>
              <div className='bg-orange-200 w-12 h-12 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white rounded-2xl text-green-600'>
              <i class="fa-solid text-2xl fa-file-contract"></i>
              </div>
              <div>
                <h4 className='text-green-600 font-bold uppercase text-xs'>Article 1</h4>
                <h2 className='font-bold text-xl'>Acceptance of Terms</h2>
              </div>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-2 py-0.5 rounded-md  flex-shrink-0'>1.1</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>By accessing or using the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.2</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>If you do not agree to these Terms, you must not access or use the Service.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>We reserve the right to modify these Terms at any time, and such modifications shall be effective immediately upon posting.  </p>
            </div>
            </div>a
      </section>
      </>
    </div>
  )
}
