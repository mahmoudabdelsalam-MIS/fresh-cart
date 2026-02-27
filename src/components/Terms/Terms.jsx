import React from 'react'  
import classes from './terms.module.css'
import PageHeader from '../PageHeader/PageHeader'
import CardTerms from '../CardTerms/CardTerms'
import { Link } from 'react-router-dom'

export default function terms() {
  return (
    <div>
      <>
      <section className={`{${classes.terms}} font-exo`}>
        <PageHeader
          title='Terms of Service'
          subTitle='Last updated: February 2026 '
          icon={<i class="fa-solid fa-file-contract"></i>}
          colors='bg-gradient-to-br from-green-800 via-red-400 to-green-400'
          />
          <div className='p-3 '>
            
          <div className='border-1 border-amber-200 p-6 sm:p-8 shadow-md my-12 rounded-3xl flex items-center   bg-yellow-50'>
            <div className='bg-yellow-400 shadow-md text-white rounded-2xl w-12 h-12 flex justify-center items-center'>
              <i class="fa-solid text-xl fa-file-contract"></i>
            </div>
            <div className='pl-4'>
              <h2 className='font-bold text-lg text-amber-900 mb-1'>Important Notice</h2>
              <p className='text-amber-800'>By accessing and using FreshCart, you accept and agree to be bound by the terms and provisions of this agreement. Please read these terms carefully before using our services.</p>
            </div>
          </div>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 '>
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




              
            </div>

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




              
            </div>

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
            </div>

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




              
            </div>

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




              
            </div>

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




              
            </div>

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




              
            </div>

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




              
            </div>
          </div>

          <hr className='my-5' />
            <div className='flex justify-between items-center'>
              <Link to={"/"} className='btn rounded-xl shadow-md py-2 px-4 bg-orange-200 hover:bg-orange-300 transition-all'><i class="fa-solid fa-arrow-left"></i> Go To Home  </Link>
              <Link to={"/policy"} className='btn rounded-xl shadow-md py-2 px-4 bg-orange-200 hover:bg-orange-300 transition-all'>View Privacy and Policy <span className='text-lg'>→</span> </Link>
            </div>
          </div>
      </section>
      </>
    </div>
  )
}
