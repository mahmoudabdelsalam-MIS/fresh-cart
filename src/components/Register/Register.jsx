import React, { useState } from 'react'  
import classes from './register.module.css'
import { FloatingLabel } from "flowbite-react";
import { Button , Alert} from 'flowbite-react';
import {HiInformationCircle} from 'react-icons/hi'
import { useFormik } from 'formik';
import * as Yup from 'yup'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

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
    }

    async function onSubmit(values) {
      console.log("submit" , values);
      try {
        setIsLoading(true)
        //call api
        const {data} = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup" , values)
        if (data.message === "success") {
          navigate("/login")
        }
        setError(null)
      } catch (error) {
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
      name: Yup.string().min(3).max(15).required("reeeeeeeeeqii"),
      email: Yup.string().email().required(),
      phone: Yup.string().matches(/^(002)?01[0-25][0-9]{8}$/ , "invalid Number").required() ,
      password: Yup.string().min(6).max(15).required().matches(/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,15}$/ , "must contain Upper and Lower Character"),
      rePassword: Yup.string().oneOf([Yup.ref("password")] , "Not Match").required()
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
      <section className={`{${classes.register}} py-20`}>
        <div className="container mx-auto px-3 mb-6">
          <div className='max-w-xl mx-auto'>
            <h2 className='text-xl font-bold '>Register</h2>

            {error && <Alert color="failure">{error}</Alert>}

            <form onSubmit={formik.handleSubmit}>
              <FloatingLabel type='text' variant="outlined" label="Name" name='name' value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur}/> 
              {formik.errors.name && formik.touched.name &&(
                <span className='text-red-500 inline-block mb-4'>{formik.errors.name}</span>)}
              
              <FloatingLabel type='email' variant="outlined" label="Email" name='email'value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
              {formik.errors.email && formik.touched.email &&(
                <span className='text-red-500 inline-block mb-4'>{formik.errors.email}</span>)}

              <FloatingLabel type='password' variant="outlined" label="Password" name='password'value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
              {formik.errors.password && formik.touched.password &&(
                <span className='text-red-500 inline-block mb-4'>{formik.errors.password}</span>)}

              <FloatingLabel type='password' variant="outlined" label="RePassword" name='rePassword'value={formik.values.rePassword} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
              {formik.errors.rePassword && formik.touched.rePassword &&(
                <span className='text-red-500 inline-block mb-4'>{formik.errors.rePassword}</span>)}

              <FloatingLabel type='tel' variant="outlined" label="Phone" name='phone'value={formik.values.phone} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
              {formik.errors.phone && formik.touched.phone &&(
                <span className='text-red-500 inline-block mb-4'>{formik.errors.phone}</span>)}

              <Button
              disabled={!(formik.isValid && formik.dirty) || isLoading}
              type='submit'
              color='blue'>
              {isLoading ? (<i className='fa fa-spinner fa-spin'></i>
              ) : ("Register")}</Button>
            </form></div>
        </div>
      </section>
      </>
    </div>
  )
}
