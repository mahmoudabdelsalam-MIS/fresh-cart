import { Navbar } from 'flowbite-react'
import { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom'
import { NavLink } from "react-router-dom";
import { AuthContext } from '../../context/authContext';
import { CartContext } from '../../context/CartContext';
import classes from './Navbar.module.css';
import cartLogo from '../../assets/images/cart-logo.svg';
import Categories from '../Categories/Categories';




export default function Nav() {
 const {authToken , setAuthToken} = useContext(AuthContext);
 const {numOfCartItems} = useContext(CartContext)
  


  function handleLogout() {
     localStorage.removeItem("token")
     setAuthToken(null)
  }


  return (
    
   <>
   
      <div className='flex justify-between text-center px-1 py-2 font-exo'>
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
            {authToken &&
            <div className='flex pr-8'>
            <div className='mx-4'>
            <i class="fa-solid mx-1 text-orange-400 fa-user"></i>
            <NavLink to="/login" className={classes.noUnderline}>Sign in</NavLink>
            </div>
            <div>
            <i class="fa-solid mx-1  text-orange-400 fa-user-plus"></i>
            <NavLink to="/register" className={classes.noUnderline}>Sign up</NavLink>
            </div>
          </div>
          }
        </div>


      </div>
      <hr className='text-gray-400' />
   <Navbar className='bg-white w-full px-4 py- shadow-md sticky top-0 z-10 font-exo h-16' fluid >
      

      








      <Navbar.Brand>
        <Link className='flex items-center' to="">
        <img className='w-12' src={cartLogo} alt="" />
        <span className="self-center  whitespace-nowrap text-2xl font-semibold dark:text-white">
           Fresh Cart
        </span>
        </Link>
      </Navbar.Brand>
      <form action="">
        <div className='relative lg:w-96 flex justify-between items-center'>
        <input 
        className='rounded-full w-full px-5 py-2 border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm'
        placeholder='Searche for Products,Brands and more...'
        type="text"
        />
        <button className='absolute right-4 rounded-full bg-orange-400 w-7 h-7'><i class="fa-solid fa-magnifying-glass"></i></button>
        </div>

        
        
      </form>
      <Navbar.Toggle />
      <Navbar.Collapse className='-mt-6 '>
        
        {authToken ? (
          <>
          <Navbar.Link>
        <NavLink className={classes.myLink} to="" >Home</NavLink>
        </Navbar.Link>
        <Navbar.Link>
        <NavLink className={classes.myLink} to="/products">Products</NavLink>
        </Navbar.Link>
        <Navbar.Link>
        <NavLink className={classes.myLink} to="/brands">Brands</NavLink>
        </Navbar.Link>




        <Navbar.Link className='relative group '>
        <p className={`${classes.myLink} cursor-pointer`} to="/categories">Categories</p>
        <Navbar.Link className='absolute top-2 left-0 mt-4 w-52 bg-white shadow-lg rounded hidden group-hover:block'>
          <NavLink to={"/categories"} className="block !no-underline px-4 py-2 hover:bg-gray-100 text-lg">All Categories</NavLink>
          <NavLink to={`/products?category=6439d2d167d9aa4ca970649f`} className="block !no-underline px-4 py-2 hover:bg-gray-100 text-lg">Electronics</NavLink>
          <NavLink to={`/products?category=6439d58a0049ad0b52b9003f`} className="block !no-underline px-4 py-2 hover:bg-gray-100 text-lg">Women's Fashoin</NavLink>
          <NavLink to={`/products?category=6439d5b90049ad0b52b90048`} className="block !no-underline px-4 py-2 hover:bg-gray-100 text-lg">Men's Fashoin</NavLink>
          <NavLink to={`/products?category=6439d30b67d9aa4ca97064b1`} className="block !no-underline px-4 py-2 hover:bg-gray-100 text-lg">Beauty & Healthy</NavLink>
          
        </Navbar.Link>
        </Navbar.Link>

        

        <Link to={"/support"} className='flex justify-between items-center group hover:text-red-500/80 transition-all '>
          <div className=''>
            <div className='flex justify-center items-center rounded-full group-hover:bg-red-200/80 transition-all bg-green-200 w-9 h-9 text-lg'>
              <i class="fa-solid text-green-600 fa-headset"></i>
            </div>
          </div>

          <div className=' border-r-2 border-gray-200 pr-4 pl-2'>
            <p className='text-xs font-light'>Support</p>
            <p className='text-xs'>24/7 Help</p>
          </div>
        </Link>


        <Navbar.Link>
        <NavLink className={classes.myLink} to="/cart"><i class="fa-solid fa-heart"></i></NavLink>
        </Navbar.Link>

        <Navbar.Link>
        <NavLink className={classes.myLink} to="/cart"><i class="fa-solid fa-cart-shopping"></i> {numOfCartItems}</NavLink>
        </Navbar.Link>
        
        
        <Navbar.Link>
        <span onClick={handleLogout} className={`${classes.myLink} cursor-pointer`}>Logout</span>
        </Navbar.Link>
          </>
          
        ) : (
          <>
        <Navbar.Link>
        <NavLink to="/login">Login</NavLink>
        </Navbar.Link>

        <Navbar.Link>
        <NavLink to="/register">Register</NavLink>
        </Navbar.Link>
          </>
        )}
        
      </Navbar.Collapse>
    </Navbar>
   </>
  );
}
