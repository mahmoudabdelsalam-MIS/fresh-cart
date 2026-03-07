import React, { useState } from 'react'  
import classes from './support.module.css'
import PageHeader from '../PageHeader/PageHeader'
import { Link } from 'react-router-dom'
import { Button } from 'flowbite-react'
import { motion, stagger } from "framer-motion";


export default function support() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    // محاكاة إرسال داتا (API call)
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000); // 2 ثانية
  };
  
    const container = {
      hidden:{},
      show:{
        transition:{
          staggerChildren: 0.3
        }
      }
    }
    const item ={
      hidden:{opacity:0 ,  x:-40},
      show:{opacity:1 , x:0,
        transition: { duration: 0.5 }
      },
      

    }


  return (
    <div>
      <>
      <section className={`{${classes.support}} font-exo`}>
        
            <PageHeader
            title='Contact Us'
            subTitle="We'd love to hear from you Get in touch with our team."
            icon={<i class="fa-solid fa-headset"></i>}
            colors='bg-gradient-to-br from-green-800 via-red-400 to-green-400'
            />
       
        <div className="containter mx-auto px-4 py-6">
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          <motion.div variants={container} initial="hidden" whileInView="show" className='col-span-1 '>
            <motion.div variants={item}  className='flex shadow-sm my-4 bg-white border border-gray-50   rounded-2xl px-4 py-4'>
              <div className='flex justify-center items-center w-12 h-12 bg-green-100 rounded-2xl'>
                <i class="fa-solid text-green-600 text-xl fa-phone"></i>
              </div>
              <div className='px-3'>
                <h3 className='font-bold '>Phone</h3>
                <p className='py-1 text-sm text-gray-500'>Mon-Fri from 8am to 6pm</p>
                <a className='text-green-600 font-bold' href="tel:+1 (800) 123-4567">+1 (800) 123-4567</a>
              </div>
            </motion.div>

            <motion.div variants={item}  className='flex shadow-sm my-4 bg-white border border-gray-50   rounded-2xl px-4 py-4'>
              <div className='flex justify-center items-center w-12 h-12 bg-green-100 rounded-2xl'>
                <i class="fa-solid text-green-600 text-xl fa-envelope"></i>
              </div>
              <div className='px-3'>
                <h3 className='font-bold '>Email</h3>
                <p className='py-1 text-sm text-gray-500'>We'll respond within 24 hours</p>
                <a className='text-green-600 font-bold' href="tel:+1 (800) 123-4567">support@freshcart.com</a>
              </div>
            </motion.div>

            <motion.div variants={item}  className='flex shadow-sm my-4 bg-white border border-gray-50   rounded-2xl px-4 py-4'>
              <div className='flex justify-center items-center w-12 h-12 bg-green-100 rounded-2xl'>
                <i class="fa-solid text-green-600 text-xl fa-location-dot"></i>
              </div>
              <div className='px-3'>
                <h3 className='font-bold '>Office</h3>
                <p className='py-1 text-sm text-gray-500'>123 Commerce Street New York, NY 10001</p>
                <a className='text-green-600' href="tel:+1 (800) 123-4567">United States</a>
              </div>
            </motion.div>

            <motion.div variants={item}  className='flex shadow-sm my-4 bg-white border border-gray-50   rounded-2xl px-4 py-4'>
              <div className='flex justify-center items-center w-12 h-12 bg-green-100 rounded-2xl'>
                <i class="fa-solid text-green-600 text-xl fa-clock"></i>
              </div>
              <div className='px-3'>
                <h3 className='font-bold '>Business Hours</h3>
                <p className='py-1 text-sm text-gray-500'>Monday - Friday: 8am - 6pm</p>
                <p className=' text-sm text-gray-500'>Saturday: 9am - 4pm</p>
                <p className=' text-sm text-gray-500'>Sunday: Closed</p>

                
              </div>
            </motion.div>

            <motion.div variants={item}  className=' shadow-sm my-4 bg-white border border-gray-50 rounded-2xl px-4 py-4'>
              
                <h3 className='font-bold mb-4'>Follow Us</h3>
              

              <div className='flex items-center gap-3'>
                <div className='flex items-center justify-center rounded-full text-gray-500 hover:bg-orange-600 hover:text-white transition-all w-10 h-10 bg-gray-100 '>
                  <i class="fa-brands fa-facebook-f"></i>
                </div>

                <div className='flex items-center justify-center rounded-full text-gray-500 hover:bg-orange-600 hover:text-white transition-all w-10 h-10 bg-gray-100 '>
                  <i class="fa-brands fa-twitter"></i>
                </div>

                <div className='flex items-center justify-center rounded-full text-gray-500 hover:bg-orange-600 hover:text-white transition-all w-10 h-10 bg-gray-100 '>
                  <i class="fa-brands fa-instagram"></i>
                </div>

                <div className='flex items-center justify-center rounded-full text-gray-500 hover:bg-orange-600 hover:text-white transition-all w-10 h-10 bg-gray-100 '>
                  <i class="fa-brands fa-linkedin-in"></i>
                </div>
                
              </div>

                
              
            </motion.div>
          </motion.div>




          <div className='col-span-2 mt-4'>
            <motion.div
            initial={{opacity:0 , y:-40}}
            whileInView={{opacity:1 , y:0}}
            transition={{duration:0.5}}
            className='bg-white rounded-xl p-6 lg:p-8 shadow-sm'>
              <div className='flex items-center mb-6 gap-3'>
                <div className='flex justify-center items-center w-12 h-12 bg-green-100 rounded-2xl'>
                <i class="fa-solid text-green-600 text-xl fa-phone"></i>
              </div>
              <div className='pl-3'>
                <h2 className='font-bold text-xl'>Send us a Message</h2>
                <p className='text-gray-500 text-sm'>Fill out the form and we'll get back to you</p>
              </div>
              </div>
              <form
               onSubmit={handleSubmit}
               className='space-y-5'>

              
              <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                <div>
                  <label className='block text-sm font-bold  mb-2 ml-1' htmlFor="name">Full Name</label>
                  <input className='w-full rounded-xl py-2.5 px-4 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all' placeholder='John Doe' type="text" name="userName" required id="userName" />
                </div>
                <div>
                  <label className='block text-sm font-bold  mb-2 ml-1' htmlFor="email">Email Address</label>
                  <input className='w-full rounded-xl py-2.5 px-4 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all' placeholder='John@example.com' type="email" required name="email" id="email" />
                </div>
              </div>
              <div>
                <label className='block text-sm font-bold  mb-2 ml-1' htmlFor="subject">Email Address</label>
                <select className='w-full rounded-xl py-2.5 px-4 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all' placeholder='' type="text" required name="subject" id="subject" >
                <option value="" selected>Select a subject</option>
                <option value="general" >General Inquiry</option>
                <option value="order" >Order Support</option>
                <option value="Returns" >Returns & Refunds</option>
                <option value="Product" >Product Information</option>
                <option value="feedback" >Feedback & Suggestions</option>
                <option value="Other" >Other</option>
                </select>
              </div>
              <div>
                  <label className='block text-sm font-bold  mb-2 ml-1' htmlFor="message">Email Address</label>
                  <textarea className='w-full rounded-xl py-2.5 px-4 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all resize-none' rows="5" placeholder='How can we help you?' type="text" required name="message" id="message" />
              </div>
              <button
              disabled={loading}
              type='submit'
              className='w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-sm shadow-green-600/20'>
              {loading ? (
          <>
            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
            <p>Sending...</p>
          </>
        ) : (
          <>
            <i className="fa-solid fa-paper-plane"></i>
            <p>Send Message</p>
          </>
        )}
              
              </button>
              {success && (
        <p className="mt-4 text-green-600 font-medium">Message sent successfully!</p>
      )}
              </form>
              
            </motion.div>

            <motion.div
            initial={{opacity:0 , y:40}}
            whileInView={{opacity:1 , y:0}}
            transition={{duration:0.5}}
            className='flex shadow-sm my-4 bg-green-50   rounded-2xl px-4 py-4'>
              <div className='flex justify-center items-center w-12 h-12 bg-white rounded-2xl'>
                <i class="fa-solid text-green-600 text-xl fa-circle-question"></i>
              </div>
              <div className='px-3'>
                <h3 className='font-bold '>Looking for quick answers?</h3>
                <p className='py-2 text-sm text-gray-500'>Check out our Help Center for frequently asked questions about orders, shipping, returns, and more.</p>
                <Link to={"helpCenter"} className='text-green-600 font-bold'>Visit Help Center →</Link>
              </div>
            </motion.div>
          </div>
        </div>
        </div>
      </section>
      </>
    </div>
  )
}
