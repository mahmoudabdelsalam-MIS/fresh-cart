import React from 'react'  
import classes from './footer.module.css'
import cartLogo from '../../assets/images/freshcart-logo.49f1b44d.svg';
import { Link } from 'react-router-dom'

export default function footer() {
  return (
    <div>
      <>
      <section className={`{${classes.footer}}`}>
        <div className=" px-2  text-white font-exo bg-gray-900 ">
            <div className='py-12 px-2  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 '>
              <div className='lg:col-span-4'>
                <a to="/home">
                <div className=' flex rounded-md px-2 py-2 w-44 ml-2 -mt-2 bg-white'>
                  <img className='' src={cartLogo} alt="" />
                  
                </div>
                </a>
                <p className={`${classes.ancor} hover:!text-gray-400  `}>FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.</p>
                <div className='flex items-center mt-4'>
                  <i class="fa-solid text-yellow-200 fa-phone"></i>
                  <p className={`${classes.ancor}`}>+1 (800) 123-4567</p>
                </div>
                <div className='flex items-center my-1'>
                  <i class="fa-solid text-yellow-200 fa-envelope"></i>
                  <p className={`${classes.ancor} `}>support@freshcart.com</p>
                </div>
                <div className='flex items-center '>
                  <i class="fa-solid text-yellow-200 fa-envelope"></i>
                  <p className={`${classes.ancor} `}>123 Commerce Street, New York, NY 10001</p>
                </div>
                <div className='flex mt-3'>
                  <div className='rounded-full cursor-pointer hover:bg-yellow-500 transition-colors bg-gray-800 w-10 h-10 mx-2 text-center flex justify-center items-center'>
                    <i class="fa-brands text-xl  fa-facebook-f"></i>
                  </div>
                  <div className='rounded-full cursor-pointer hover:bg-yellow-500 transition-colors bg-gray-800 w-10 h-10 mx-2 text-center flex justify-center items-center'>
                    <i class="fa-brands text-xl fa-twitter"></i>
                  </div>
                  <div className='rounded-full cursor-pointer hover:bg-yellow-500 transition-colors bg-gray-800 w-10 h-10 mx-2 text-center flex justify-center items-center'>
                    <i class="fa-brands text-xl fa-instagram"></i>
                  </div>
                  <div className='rounded-full cursor-pointer hover:bg-yellow-500 transition-colors bg-gray-800 w-10 h-10 mx-2 text-center flex justify-center items-center'>
                    <i class="fa-brands text-xl fa-youtube"></i>
                  </div>
                </div>
              </div>
              <div className='lg:col-span-2 -mt-2 flex flex-col'>
                <h3 className='text-xl mb-3 font-bold'>Shop</h3>
                <Link to={"/products"} className={classes.ancor}>All Products</Link>
                <Link to={"/categories"} className={classes.ancor}>Categories</Link>
                <Link to={"/brands"} className={classes.ancor}>Brands</Link>
                <Link to={`/products?category=6439d2d167d9aa4ca970649f`} className={classes.ancor}>Electronics</Link>
                <Link to={`/products?category=6439d5b90049ad0b52b90048`} className={classes.ancor}>Men's Fashion</Link>
                <Link to={`/products?category=6439d58a0049ad0b52b9003f`} className={`${classes.ancor} my-2`}>Women's Fashion</Link>
              </div>
              <div className='lg:col-span-2 -mt-2 flex flex-col'>
                <h3 className='text-xl mb-3 font-bold'>Account</h3>
                <Link to={"/account"} className={classes.ancor}>My Account</Link>
                <Link to={"/allorders"} className={classes.ancor}>Order History</Link>
                <Link to={"/wishlist"} className={classes.ancor}>Wishlist</Link>
                <Link to={"/cart"} className={classes.ancor}>Shopping Cart</Link> 
                <Link to={"/login"} className={classes.ancor}>Sign In</Link>
                <Link to={"/register"} className={`${classes.ancor} my-2`}>Create Account</Link>
              </div>
              <div className='lg:col-span-2 -mt-2 flex flex-col'>
                <h3 className='text-xl mb-3 font-bold'>Support</h3>
                <Link to={"/support"}  className={classes.ancor}>Contact Us</Link>
                <Link to={"/support"} className={classes.ancor}>Help Center</Link>
                <Link to={"/allorders"} className={classes.ancor}>Shipping Info</Link>
                <Link to={"/returns"} className={classes.ancor}>Returns & Refunds</Link>
                <Link to={"/allorders"} className={classes.ancor}>Track Order</Link>
              </div>
              <div className='lg:col-span-2 -mt-2 flex flex-col'>
                <h3 className='text-xl mb-3 font-bold'>Legal</h3>
                <Link to={"/Policy"} className={classes.ancor}>Privacy Policy</Link>
                <Link to={"/terms"} className={classes.ancor}>Terms of Service</Link>
                <Link to={"/cookie"} className={classes.ancor}>Cookie Policy</Link>
              </div>

            </div>
            <div className='flex justify-between items-center border-gray-500 border-t-2 pt-6'>
          <div class={classes.credit}>
            <p>© 2026 FreshCart. All rights reserved.</p>
          </div>
          <div className='flex justify-between items-center'>
            <div class={classes.credit}>
                <i  class="fa-brands mr-2  fa-cc-visa"></i>
                <p>Visa</p>
            </div >
            <div class={classes.credit}>
                <i class="fa-brands mr-2 fa-cc-mastercard"></i>
                <p>Master Card</p>
            </div>
            <div class={classes.credit}>
                <i class="fa-brands mr-2 fa-cc-paypal"></i>
                <p>Paypal</p>
            </div>
          </div>
            </div>
        </div>
        
      </section>
      </>
    </div>
  )
}
