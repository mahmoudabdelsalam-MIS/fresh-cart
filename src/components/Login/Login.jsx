import React, { useContext, useState } from 'react'  
import classes from './Login.module.css'
import { FloatingLabel } from "flowbite-react";
import { Button , Alert} from 'flowbite-react';
import {HiInformationCircle} from 'react-icons/hi'
import { useFormik } from 'formik';
import * as Yup from 'yup'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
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
      <section className={`{${classes.login}} py-20`}>
        <div className="container mx-auto px-3 mb-6">
          <div className='max-w-xl mx-auto'>
            <h2 className='text-xl font-bold '>login</h2>

            {error && <Alert color="failure">{error}</Alert>}

            <form onSubmit={formik.handleSubmit}>
              
              
              <FloatingLabel type='email' variant="outlined" label="Email" name='email'value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
              {formik.errors.email && formik.touched.email &&(
                <span className='text-red-500 inline-block mb-4'>{formik.errors.email}</span>)}

              <FloatingLabel type='password' variant="outlined" label="Password" name='password'value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
              {formik.errors.password && formik.touched.password &&(
                <span className='text-red-500 inline-block mb-4'>{formik.errors.password}</span>)}

              <Button
              disabled={!(formik.isValid && formik.dirty) || isLoading}
              type='submit'
              color='blue'>
              {isLoading ? (<i className='fa fa-spinner fa-spin'></i>
              ) : ("login")}</Button>
            </form></div>
        </div>
      </section>
      </>
    </div>
  )
}
