import React from 'react'  
import classes from './policy.module.css'
import { Link } from 'react-router-dom'
import PageHeader from '../PageHeader/PageHeader'

export default function policy() {
  return (
    <div>
      <>
      <section className={`{${classes.terms}} font-exo`}>
        <PageHeader
          title='Privacy Policy'
          subTitle='Last updated: February 2026 '
          icon={<i class="fa-solid fa-shield-halved"></i>}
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
              <i class="fa-solid text-2xl fa-database"></i>
              </div>
              <div>
                <h4 className='text-green-600 font-bold uppercase text-xs'>Article 1</h4>
                <h2 className='font-bold text-xl'>Information We Collect</h2>
              </div>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-2 py-0.5 rounded-md  flex-shrink-0'>1.1</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'> <span className='font-bold'>Personal Data:</span> Name, email address, phone number, and shipping address.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.2</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'> <span className='font-bold'>Payment  Data:</span> Credit card information processed securely through our payment providers.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'> <span className='font-bold'>Technical Data:</span> IP address, browser type, device information, and access times.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'> <span className='font-bold'>Usage Data:</span> Payment </p>
            </div>




              
            </div>

            <div className='group bg-white border-1 border-gray-200 hover:shadow-lg  transition-all rounded-2xl shadow-md p-6' >

            <div className='flex gap-3'>
              <div className='bg-orange-200 w-12 h-12 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white rounded-2xl text-green-600'>
              <i class="fa-solid text-2xl fa-file-contract"></i>
              </div>
              <div>
                <h4 className='text-green-600 font-bold uppercase text-xs'>Article 2</h4>
                <h2 className='font-bold text-xl'>How We Use Your Information</h2>
              </div>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-2 py-0.5 rounded-md  flex-shrink-0'>1.1</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>To process and fulfill your orders.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.2</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>To send order confirmations and shipping updates.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>To provide customer support and respond to inquiries</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>To improve our products, services, and user experience.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>To send promotional communications (with your consent).</p>
            </div>




              
            </div>

            <div className='group bg-white border-1 border-gray-200 hover:shadow-lg  transition-all rounded-2xl shadow-md p-6' >

            <div className='flex gap-3'>
              <div className='bg-orange-200 w-12 h-12 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white rounded-2xl text-green-600'>
              <i class="fa-solid text-2xl fa-lock"></i>
              </div>
              <div>
                <h4 className='text-green-600 font-bold uppercase text-xs'>Article 3</h4>
                <h2 className='font-bold text-xl'>Data Protection</h2>
              </div>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-2 py-0.5 rounded-md  flex-shrink-0'>1.1</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>We implement industry-standard encryption (SSL/TLS) for all data transfers.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.2</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>Payment information is processed by PCI-compliant payment providers.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>We conduct regular security audits and vulnerability assessments.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>Access to personal data is restricted to authorized personnel only.</p>
            </div>
            </div>

            <div className='group bg-white border-1 border-gray-200 hover:shadow-lg  transition-all rounded-2xl shadow-md p-6' >

            <div className='flex gap-3'>
              <div className='bg-orange-200 w-12 h-12 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white rounded-2xl text-green-600'>
              <i class="fa-solid text-2xl fa-cookie"></i>
              </div>
              <div>
                <h4 className='text-green-600 font-bold uppercase text-xs'>Article 4</h4>
                <h2 className='font-bold text-xl'>Cookies</h2>
              </div>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-2 py-0.5 rounded-md  flex-shrink-0'>1.1</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>We use cookies to enhance your browsing experience and remember preferences.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.2</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>You can control cookie settings through your browser preferences.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>Disabling cookies may affect the functionality of certain features. </p>
            </div>




              
            </div>

            <div className='group bg-white border-1 border-gray-200 hover:shadow-lg  transition-all rounded-2xl shadow-md p-6' >

            <div className='flex gap-3'>
              <div className='bg-orange-200 w-12 h-12 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white rounded-2xl text-green-600'>
              <i class="fa-solid text-2xl fa-share-nodes"></i>
              </div>
              <div>
                <h4 className='text-green-600 font-bold uppercase text-xs'>Article 5</h4>
                <h2 className='font-bold text-xl'>Information Sharing</h2>
              </div>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-2 py-0.5 rounded-md  flex-shrink-0'>1.1</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>We do not sell, trade, or rent your personal information to third parties.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.2</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>We may share data with trusted service providers who assist in our operations.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>We may disclose information when required by law or to protect our rights.</p>
            </div>




              
            </div>

            <div className='group bg-white border-1 border-gray-200 hover:shadow-lg  transition-all rounded-2xl shadow-md p-6' >

            <div className='flex gap-3'>
              <div className='bg-orange-200 w-12 h-12 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white rounded-2xl text-green-600'>
              <i class="fa-solid text-2xl fa-file-contract"></i>
              </div>
              <div>
                <h4 className='text-green-600 font-bold uppercase text-xs'>Article 6</h4>
                <h2 className='font-bold text-xl'>Your Rights</h2>
              </div>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-2 py-0.5 rounded-md  flex-shrink-0'>1.1</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>Access: Request a copy of your personal data.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.2</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>Rectification: Request correction of inaccurate data</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>Erasure: Request deletion of your personal data.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>Portability: Request your data in a portable format.</p>
            </div>
            <div className='mt-4 flex items-start '>
              <span className='text-sm font-bold text-green-600 bg-orange-200 px-1 py-0.5 rounded-md flex-shrink-0'>1.3</span>
              <p className='text-sm text-gray-600 font-semibold ml-3'>Opt-out: Unsubscribe from marketing communications at any time.</p>
            </div>




              
            </div>

            <div className='group bg-white border-1 border-gray-200 hover:shadow-lg  transition-all rounded-2xl shadow-md p-6' >

            <div className='flex gap-3'>
              <div className='bg-orange-200 w-12 h-12 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white rounded-2xl text-green-600'>
              <i class="fa-solid text-2xl fa-clock"></i>
              </div>
              <div>
                <h4 className='text-green-600 font-bold uppercase text-xs'>Article 7</h4>
                <h2 className='font-bold text-xl'>Data Retention</h2>
              </div>
            </div>
            <div className='mt-4 flex items-start '>
              <p className='text-sm text-gray-600 font-semibold ml-3'>We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. Account data is deleted within 30 days of account closure upon request.</p>
            </div>





              
            </div>

            <div className='group bg-white border-1 border-gray-200 hover:shadow-lg  transition-all rounded-2xl shadow-md p-6' >

            <div className='flex gap-3'>
              <div className='bg-orange-200 w-12 h-12 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white rounded-2xl text-green-600'>
              <i class="fa-solid text-2xl fa-envelope"></i>
              </div>
              <div>
                <h4 className='text-green-600 font-bold uppercase text-xs'>Article 8</h4>
                <h2 className='font-bold text-xl'>Contact Us</h2>
              </div>
            </div>
            <div className='mt-4 flex items-start '>
              <p className='text-sm text-gray-600 font-semibold ml-3'>For questions about this Privacy Policy or to exercise your rights, contact our Data Protection Officer at <span className='text-orange-400 cursor-pointer'>privacy@freshcart.com</span> </p>
            </div>





              
            </div>
          </div>

          <hr className='my-5' />
            <div className='flex justify-between items-center'>
              <Link to={"/"} className='btn rounded-xl shadow-md py-2 px-4 bg-orange-200 hover:bg-orange-300 transition-all'><i class="fa-solid fa-arrow-left"></i> Go To Home  </Link>
              <Link to={"/terms"} className='btn rounded-xl shadow-md py-2 px-4 bg-orange-200 hover:bg-orange-300 transition-all'>View Terms of Services <span className='text-lg'>→</span> </Link>
            </div>
          </div>
      </section>
      </>
    </div>
  )
}
