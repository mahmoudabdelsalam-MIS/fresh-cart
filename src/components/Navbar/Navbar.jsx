import { Navbar } from 'flowbite-react'
import { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom'
import { NavLink } from "react-router-dom";
import { AuthContext } from '../../context/authContext';
import { CartContext } from '../../context/CartContext';
import classes from './Navbar.module.css';
import cartLogo from '../../assets/images/cart-logo.svg';
import Categories from '../Categories/Categories';
import { WishListContext } from '../../context/WishListContext';




export default function Nav() {
 const {authToken , setAuthToken} = useContext(AuthContext);
 const {numOfCartItems} = useContext(CartContext)
 const {numOfWishItems} = useContext(WishListContext)

 const name = localStorage.getItem("Name");
 console.log(name);
 


  function handleLogout() {
     localStorage.removeItem("token")
     setAuthToken(null)
  }


  return (
    
   <>
   
      <div className='hidden lg:flex justify-between text-center px-1 py-2 font-exo'>
        <div className='flex justify-between'>
        <div className='flex items-center text-md px-4 justify-between'>
          <i class="fa-solid text-orange-400 fa-sm fa-truck m"></i>
          <p className='mx-2'>Free Shipping on Orders 500 EGP</p>
        </div>
        <div className='flex text-md items-center'>
          <i class="fa-solid text-orange-400 fa-gift"></i>
          <p className='mx-2'>New Arrivals Daily</p>
        </div>
        </div>

        <div className='flex justify-between'>
          
            <div className='flex items-center text-gray-500 hover:text-orange-400 transition-all duration-500 cursor-pointer text-md px-4 justify-between'>
          <i class="fa-solid  fa-phone"></i>
          <p className='mx-2'>+1 (800) 123-4567</p>
            </div>
        <div className='flex items-center text-gray-500 hover:text-orange-400 transition-all duration-500 cursor-pointer text-md px-4 justify-between border-r-2 border-gray-100'>
          <i class="fa-solid  fa-envelope"></i>
          <p className='mx-2'>support@freshcart.com</p>
        </div>
          {/* محتاج اظبط حته لو انا مسجل الايقونات دي تختفي */}
            {authToken ? (//لو مسجل هيظهر الاسم
            <div className='flex pr-8'>
            <div className='mx-4 flex'>
            <i class="fa-solid mx-1 text-orange-400 fa-user"></i>
            <p className={classes.noUnderline}>{name}</p>
            </div>
            </div>
          ):(//لو مش مسجل
            <div className='flex pr-8'>
            <div className='mx-4'>
            <i class="fa-solid mx-1 text-orange-400 fa-user"></i>
            <NavLink to="/login" className={`${classes.noUnderline} transition-all`}>Sign in</NavLink>
            </div>
            <div>
            <i class="fa-solid mx-1  text-orange-400 fa-user-plus"></i>
            <NavLink to="/register" className={`${classes.noUnderline} transition-all`}>Sign up</NavLink>
            </div>
          </div>
          )}
        </div>


      </div>
      <hr className='text-gray-400' />
   <Navbar className='bg-white w-full px-4 py- shadow-md sticky top-0 z-30 font-exo ' fluid >
      

      








      <Navbar.Brand>
        <Link className='flex items-center' to="">
        <img className='w-12' src={cartLogo} alt="" />
        <span className="self-center  whitespace-nowrap text-2xl font-semibold dark:text-white">
           Fresh Cart
        </span>
        </Link>
      </Navbar.Brand>

      <Navbar.Toggle className='lg:hidden'/>
      <Navbar.Collapse className=' w-full lg:flex  lg:w-auto -mt-6 '>
        
        {authToken ? (
          <>
          <div className=' lg:flex lg:items-center gap-8'>
          <Navbar.Link>
        <NavLink className={`${classes.myLink} my-a !no-underline`} to="/" >Home</NavLink>
        </Navbar.Link>
        <Navbar.Link>
        <NavLink className={`${classes.myLink} !no-underline`} to="/products">Products</NavLink>
        </Navbar.Link>
        <Navbar.Link>
        <NavLink className={`${classes.myLink} !no-underline transition-all`} to="/brands">Brands</NavLink>
        </Navbar.Link>




        <div className='relative group '>
        <p className={`${classes.myLink} group !no-underline my-2 lg:my-0   cursor-pointer`} >Categories <i class="fa-solid text-sm group-hover:rotate-180 transition-all fa-chevron-down"></i></p>
        <Navbar.Link className='absolute top-8 left-0  w-52 bg-white shadow-lg rounded hidden group-hover:block'>
          <NavLink to={"/categories"} className="block !no-underline px-4 py-2 hover:bg-gray-100 text-lg">All Categories</NavLink>
          <NavLink to={`/products?category=6439d2d167d9aa4ca970649f`} className="block transition-all !no-underline px-4 py-2 hover:bg-gray-100 text-lg">Electronics</NavLink>
          <NavLink to={`/products?category=6439d58a0049ad0b52b9003f`} className="block transition-all !no-underline px-4 py-2 hover:bg-gray-100 text-lg">Women's Fashoin</NavLink>
          <NavLink to={`/products?category=6439d5b90049ad0b52b90048`} className="block transition-all !no-underline px-4 py-2 hover:bg-gray-100 text-lg">Men's Fashoin</NavLink>
          <NavLink to={`/products?category=6439d30b67d9aa4ca97064b1`} className="block transition-all !no-underline px-4 py-2 hover:bg-gray-100 text-lg">Beauty & Healthy</NavLink>
          
        </Navbar.Link>
        </div>
        </div>

        

        <Link to={"/support"} className='flex lg:justify-between items-center group hover:text-red-500/80 transition-all '>
          <div className=''>
            <div className='flex justify-center items-center rounded-full  group-hover:bg-red-200/80 transition-all bg-green-200 w-9 h-9 text-lg'>
              <i class="fa-solid text-green-600 fa-headset"></i>
            </div>
          </div>

          <div className=' lg:border-r-2 lg:border-gray-200 pr-4 pl-2 transition-all'>
            <p className='text-xs font-light'>Support</p>
            <p className='text-xs'>24/7 Help</p>
          </div>
        </Link>

        <div className='lg:flex gap-6 items-center'>

        <div className='relative flex items-center  w-10 h-10 rounded-full justify-center'>
        <Navbar.Link>
        <NavLink className={`${classes.myLink} transition-all !no-underline`} to="/wishlist">
        <i class="fa-solid text-2xl fa-heart"></i>
        {numOfWishItems > 0 && <p className='absolute top-0 right-0 ring-4 text-xs ring-white bg-orange-500 w-4 h-4 text-white  text-center rounded-full'>{numOfWishItems}</p>}
        </NavLink>
        </Navbar.Link>
        </div>

        <div className='relative flex items-center  w-10 h-10 rounded-full justify-center'>
        <Navbar.Link>
        <NavLink className={`${classes.myLink} flex transition-all !no-underline`} to="/cart">
        <i class="fa-solid text-2xl  fa-cart-shopping"></i>
        {numOfCartItems > 0 && <p className='absolute top-0 right-0 ring-4 text-xs ring-white bg-orange-500 w-4 h-4 text-white  text-center rounded-full'>{numOfCartItems}</p>}
        </NavLink>
        </Navbar.Link>
        </div>
        
        <Navbar.Link>
        <Link to={"/login"} onClick={handleLogout} className={`${classes.myLink} text-lg shadow-md text-center cursor-pointer !no-underline bg-orange-500  sm:px-5 lg:px-9 py-2 text-white rounded-lg hover:bg-orange-600 transition-all`}>Logout</Link>
        </Navbar.Link>
        </div>
          </>
          
        ) : (
          <>
        <Navbar.Link>
        <NavLink className={"text-lg shadow-md !no-underline bg-orange-500 px-9 py-2 text-white rounded-lg hover:bg-orange-600 transition-all"} to="/login">Login</NavLink>
        </Navbar.Link>

        <Navbar.Link>
        <NavLink className={"text-lg shadow-md !no-underline bg-orange-500 px-4 py-2 text-white rounded-lg hover:bg-orange-600 transition-all"} to="/register">Register</NavLink>
        </Navbar.Link>
          </>
        )}
        
      </Navbar.Collapse>
    </Navbar>
   </>
  );
}
