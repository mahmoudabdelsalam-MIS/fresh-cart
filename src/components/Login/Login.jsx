import React, { useContext, useState } from 'react'  
import classes from './Login.module.css'
import freshImg from '../../assets/images/2e5810ff3e-e750761ebcd4ae5907db.png'
import { FloatingLabel } from "flowbite-react";
import { Button , Alert} from 'flowbite-react';
import {HiInformationCircle} from 'react-icons/hi'
import { useFormik } from 'formik';
import * as Yup from 'yup'
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/authContext';

export default function Login() {
  const navigate = useNavigate()
  const[error , setError] =useState(null)
  const[isLoading , setIsLoading] = useState(false)
  const {setAuthToken} = useContext(AuthContext)
  const initialValues={
      name:"",
      email:"",
      phone:"",
      password:"",
      rePassword:"",
    }

    async function onSubmit(values) {
      console.log("submit" , values);
      try {
        setIsLoading(true)
        //call api
        const {data} = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin" , values)
        if (data.message === "success") {
          //navigate to home
          setAuthToken(data.token)
          localStorage.setItem("token" , data.token)
          navigate("/")
        }
        setError(null)
      } catch (error) {
        setError(error.response.data.message)
      } finally {
        setIsLoading(false)
      }
    }

    

    const validationSchema = Yup.object().shape({
      
      email: Yup.string().email().required(),
      
      password: Yup.string().min(6).max(15).required().matches(/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,15}$/ , "must contain Upper and Lower Character"),
      
    });

  const formik = useFormik({
    initialValues,
    onSubmit,
    validationSchema
  });


  return (
    <div>
      <>
      <section className={`{${classes.login}} py-20 font-exo`}>
        <div className="container px-3 py-16 mx-auto">
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto'>
            <div className='hidden lg:block'>
              <div className='text-center space-y-5 mb-3'>
                <img className='w-full h-96 object-cover rounded-2xl shadow-lg' src={freshImg} alt="" />
              </div>
              <div className='space-y-4'>
                <h2 className='text-3xl text-center font-bold'>FreshCart - Your One-Stop Shop for Fresh Products</h2>
                <p className='text-lg text-center text-gray-700'>join thousands of happy customers who trust FreshCart for their daily grocery needs</p>
                <div className=' flex justify-center items-center space-x-9'>
                  <div className='flex items-center justify-center space-x-2 text-gray-400 '>
                    <i class="fa-solid text-sm text-orange-500 fa-truck"></i>
                    <p>Free Delivery</p>
                  </div>
                  <div className='flex items-center justify-center space-x-2 text-gray-400 '>
                    <i class="fa-solid text-sm text-orange-500 fa-shield-halved"></i>
                    <p>Secure Payment</p>
                  </div>
                  <div className='flex items-center justify-center space-x-2 text-gray-400 '>
                    <i class="fa-solid text-sm text-orange-500 fa-clock"></i>
                    <p>24/7 Support</p>
                  </div>  
                </div>
              </div>
              
            </div>
            <div className='w-full'>
                <div className='bg-white rounded-2xl shadow-xl p-8 lg:p-12'>
                  <div className='text-center mb-8'>
                    <div className='flex items-center justify-center mb-3'>
                      <span className='font-bold text-3xl'><span className='text-orange-500'>Fresh</span>Cart</span>
                    </div>
                    <div>
                      <h1 className='text-2xl font-bold text-gray-800'>Welcome Back!</h1>
                      <p className='text-gray-600'>Sign in to continue your fresh shopping experience</p>
                    </div>
                    <div className='flex flex-col justify-center items-center gap-3 py-4'>
                      <button className='btn w-full font-bold border-2 border-gray-300 hover:border-red-500  rounded-lg px-6 py-2.5 text-center hover:bg-red-100'><i class="fa-brands text-red-600 fa-google"></i> Continue With Google</button>
                      <button className='btn w-full font-bold border-2 border-gray-300 hover:border-blue-500  rounded-lg px-6 py-2.5 text-center hover:bg-blue-100'><i class="fa-brands text-blue-600 fa-facebook"></i> Continue With Facebook</button>
                    </div>
                    <div
                    className="relative w-full h-px bg-gray-300 my-3 flex items-center
                    before:content-['or'] before:absolute before:top-1/2 before:left-1/2
                    before:-translate-x-1/2 before:-translate-y-1/2
                  before:bg-white before:px-4 before:text-gray-600"
                    aria-hidden="true"
                    >
                    <span className="sr-only ">or</span>
                    </div>
                    <div className=''>
                      {error && <Alert color="failure">{error}</Alert>}

            <form className='flex flex-col gap-3' onSubmit={formik.handleSubmit}>
              
              
              <FloatingLabel type='email' variant="outlined" label="Email" name='email'value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
              {formik.errors.email && formik.touched.email &&(
                <span className='text-red-500 inline-block mb-4'>{formik.errors.email}</span>)}

              <FloatingLabel type='password' variant="outlined" label="Password" name='password'value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
              {formik.errors.password && formik.touched.password &&(
                <span className='text-red-500 inline-block mb-4'>{formik.errors.password}</span>)}

              <div className="text-right">
                <Link
                  to="/forgetPassword"
                  className="text-sm text-orange-500 font-semibold"
                >
                  Forgot Password?
                </Link>
              </div>

              <Button
              disabled={!(formik.isValid && formik.dirty) || isLoading}
              type='submit'
              className='text-2xl font-bold bg-orange-500'>
              
              {isLoading ? (<i className='fa fa-spinner fa-spin'></i>
              ) : ("Login")}</Button>
            </form>
            <hr className='mt-3 text-gray-300' />
                    </div>
                    <div className='pt-3'>
                      <p className='text-center'>New to FreshCart? <Link className='text-orange-500 font-bold ' to={"/register"}>Create an account</Link></p>
                    </div>
                    <div className='flex justify-center items-center gap-4 py-3 text-xs'>
                      <div className='flex items-center justify-center space-x-2 text-gray-400 '>
                    <i class="fa-solid text-sm text-gray-500 fa-lock"></i>
                    <p>SSL Secured</p>
                  </div>

                  <div className='flex items-center justify-center space-x-2 text-gray-400 '>
                    <i class="fa-solid text-sm text-gray-500 fa-users"></i>
                    <p>50K+ Users</p>
                  </div>

                  <div className='flex items-center justify-center space-x-2 text-gray-400 '>
                    <i class="fa-solid text-sm text-gray-500 fa-star"></i>
                    <p>4.9 Rating</p>
                  </div>
                    </div>
                  </div>
                </div>

              </div>
          </div>
        </div>
      </section>
      </>
    </div>
  )
}
