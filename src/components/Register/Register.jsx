  import React, { useState } from 'react'  
  import classes from './register.module.css'
  import userImg from '../../assets/images/review-author.png'
  import { FloatingLabel } from "flowbite-react";
  import { Button , Alert} from 'flowbite-react';
  import {HiInformationCircle} from 'react-icons/hi'
  import { Rating, RatingStar } from "flowbite-react";
  import { Field, useFormik } from 'formik';
  import * as Yup from 'yup'
  import axios from 'axios';
  import { Link, useNavigate } from 'react-router-dom';


  export default function Register() {
    
    const navigate = useNavigate()
    const[error , setError] =useState(null)
    const[isLoading , setIsLoading] = useState(false)
    const initialValues={
        name:"",
        email:"",
        phone:"",
        password:"",
        rePassword:"",
        terms: false,
      }


      async function onSubmit(values) {
        console.log("submit" , values);
        try {
          setIsLoading(true)
          //call api
          const {data} = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup" , values)
          if (data.message === "success") {
            localStorage.setItem("Name", values.name);
            navigate("/login")
          }
          setError(null)
        } catch (error) {
          console.log(error.response.data);
          setError(error.response.data.message)
        } finally {
          setIsLoading(false)
        }
      }

      function validate(values) {
        
        
        let errors = {}

        if (!values.name) {
          errors.name = "Namee is required"
        }else if(values.name.length < 3){
          errors.name = "Name Must Be at least 3 Charactars long"
        }else if(values.name.length > 15){
          errors.name = "Name Must Be at Most 15 Charactars long"
        }

        if(!values.email){
        errors.email = "email is required"
        }else if(!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)){
          errors.email = 'Invalid email address';
        }

        if (!values.password) {
          errors.password = "password is required"
        }else if(values.password.length < 8){
          errors.password = "password at least 8 "
        }else if(values.password.length > 15){
          errors.password = "password at most 15 "
        }else if(!/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,15}$/.test(values.password)){
          errors.password = "password must contain at least one uppercase & one number"
        }


        if (!values.rePassword) {
          errors.rePassword = "rePassword is required"
        }else if(values.rePassword !== values.password){
          errors.rePassword = "passwords do not match"
        }

        if (!values.phone) {
          errors.phone = "phone is required"
        }else if(!/^(002)?01[0-25][0-9]{8}$/.test(values.phone)){
          errors.phone = "invalid phone Number"
        }

        console.log("validate" , values)
        return errors;
      }

      const validationSchema = Yup.object().shape({
        name: Yup.string().min(3).max(15).required("Name is Required"),
        email: Yup.string().email().required(),
        phone: Yup.string().matches(/^(002)?01[0-25][0-9]{8}$/ , "invalid Number").required() ,
        password: Yup.string().min(6).max(15).required().matches(/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,15}$/ , "must contain Upper and Lower Character"),
        rePassword: Yup.string().oneOf([Yup.ref("password")] , "Not Match").required(),
        terms: Yup.boolean().oneOf([true], "You must accept the terms"),
      });

    const formik = useFormik({
      initialValues,
      onSubmit,
      //validate,
      validationSchema
    });
    

    return (
      <div>
        <>
        <section className={`{${classes.register}} py-10 font-exo`}>
          <div className="container max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 p-4">
            <div className=''>
              <h2 className='text-4xl text-gray-800 font-bold'>Welcome to <span className='text-orange-500'>FreshCart</span></h2>
              <p className='text-xl mt-2 mb-4 font-semibold'>Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.</p>
              <div className=' items-start  my-8'>
                <div className='flex items-center my-3'>
                  <div className='w-12 h-12 bg-green-300 rounded-full flex items-center justify-center'>
                    <i class="fa-solid text-lg text-green-600 fa-star"></i>
                  </div>
                  <div className='content pl-3'>
                    <h3 className='text-gray-800 text-lg font-bold py-1'>Premium Quality</h3>
                    <p className='text-gray-600 text-medium font-semibold'>Premium quality products sourced from trusted suppliers.</p>
                  </div>
                </div>
                
                <div className='flex items-center my-3'>
                  <div className='w-12 h-12 bg-green-300 rounded-full flex items-center justify-center'>
                    <i class="fa-solid text-lg text-green-600 fa-truck-fast"></i>
                  </div>
                  <div className='content pl-3'>
                    <h3 className='text-gray-800 text-lg font-bold py-1'>Fast Delivery</h3>
                    <p className='text-gray-600 text-medium font-semibold'>Same-day delivery available in most areas</p>
                  </div>
                </div>

                <div className='flex items-center my-3'>
                  <div className='w-12 h-12 bg-green-300 rounded-full flex items-center justify-center'>
                    <i class="fa-solid text-lg text-green-600 fa-shield-halved"></i>
                  </div>
                  <div className='content pl-3'>
                    <h3 className='text-gray-800 text-lg font-bold py-1'>Secure Shopping</h3>
                    <p className='text-gray-600 text-medium font-semibold'>Your data and payments are completely secure</p>
                  </div>
                </div>
              </div>

              <div className='bg-gray-50/10 shadow-md rounded-xl p-3'>
              <div className='flex '>
                <img className='w-12 h-12' src={userImg} alt="" />
                <div className='ml-3'>
                <p className='font-semibold'>Sarah Johnson</p>
                <Rating>
                <RatingStar color='gold' />
                <RatingStar color='gold' />
                <RatingStar color='gold' />
                <RatingStar color='gold' />
                <RatingStar color='gold' />
                </Rating>
                </div>
                </div>
                <div className='pt-3 pb-1'>
                  <p className='text-gray-600 italic'>"FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"</p>
                </div>
              </div>
              
            </div>

            <div className='bg-white rounded-xl shadow-md px-4 py-8'>
              <h2 className='text-3xl text-gray-800  text-center font-bold'>Create Your Account</h2>
              <p className='text-gray-700 font-semibold text-center py-2'>Start your fresh journey with us today</p>
              <div className=' flex items-center gap-2 py-3'>
                <button className='btn w-full font-bold border-1 border-gray-300 hover:border-gray-400  rounded-lg px-6 py-2 text-center hover:bg-gray-100'><i class="fa-brands text-red-600 fa-google"></i> Google</button>
                <button className='btn w-full font-bold border-1 border-gray-300 hover:border-gray-400  rounded-lg px-6 py-2 text-center hover:bg-gray-100'><i class="fa-brands text-blue-600 fa-facebook"></i> Facebook</button>

              </div>
              <div className=''>
                <div
                className="relative w-full h-px bg-gray-300/30 my-4 flex items-center
                before:content-['or'] before:absolute before:top-1/2 before:left-1/2
                before:-translate-x-1/2 before:-translate-y-1/2
              before:bg-white before:px-4 before:text-gray-600"
                aria-hidden="true"
                >
                <span className="sr-only">or</span>
                </div>
                {error && <Alert color="failure">{error}</Alert>}

              <form className='flex flex-col gap-3' onSubmit={formik.handleSubmit}>

                
                <FloatingLabel type='text' variant="outlined" label="Name" name='name' value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur}/> 
                {formik.errors.name && formik.touched.name &&(
                  <span className='text-red-500 inline-block mb-4'>{formik.errors.name}</span>)}
                
                <FloatingLabel type='email' variant="outlined" label="Email" name='email'value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
                {formik.errors.email && formik.touched.email &&(
                  <span className='text-red-500 inline-block mb-4'>{formik.errors.email}</span>)}

                <FloatingLabel type='password' variant="outlined" label="Password" name='password'value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
                {formik.errors.password && formik.touched.password &&(
                  <span className='text-red-500 inline-block mb-4'>{formik.errors.password}</span>)}

                <FloatingLabel type='password' variant="outlined" label="Confirm Password" name='rePassword'value={formik.values.rePassword} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
                {formik.errors.rePassword && formik.touched.rePassword &&(
                  <span className='text-red-500 inline-block mb-4'>{formik.errors.rePassword}</span>)}

                <FloatingLabel type='tel' variant="outlined" label="Phone" name='phone'value={formik.values.phone} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
                {formik.errors.phone && formik.touched.phone &&(
                  <span className='text-red-500 inline-block mb-4'>{formik.errors.phone}</span>)}

                  <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formik.values.terms}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-600 font-semibold">
                    I agree to the <Link to={"/terms"} className="text-orange-500 ">Terms & Conditions</Link> and <Link to={"/policy"} className="text-orange-500 ">Privacy Policy</Link>
                  </span>
                </label>

                {formik.errors.terms && formik.touched.terms && (
                  <span className="text-red-500 text-sm">
                    {formik.errors.terms}
                  </span>
                  )}

                <Button
                disabled={!(formik.isValid && formik.dirty) || isLoading}
                type='submit'
                className='text-2xl font-bold bg-orange-500 '
                >
                

                {isLoading ? (<i className='fa fa-spinner fa-spin'></i>
                ) : ("Create Account")}</Button>
              </form>
              <hr className='mt-3 text-gray-300'/>
              </div>
              <div className='pt-3'>
                <p className='text-center'>Already have an account? <Link className='text-orange-500 font-bold ' to={"/login"}>Sign In</Link></p>
              </div>
            </div>
          </div>
        </section>
        </>
      </div>
    )
  }
