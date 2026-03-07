import React, { useState } from 'react'  
import classes from './forgetPassword.module.css'
import axios from 'axios';
import { toast } from 'react-toastify';
import {Link , useNavigate } from "react-router-dom";
import freshImg from '../../assets/images/2e5810ff3e-e750761ebcd4ae5907db.png'


export default function forgetPassword() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");//1
  const [resetCode, setResetCode] = useState("");//2
  const [newPassword, setNewPassword] = useState("");//3

  async function sendEmail() {
    await axios.post(
      "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
      { email }
    );
    setStep(2);
  }

  async function verifyCode() {
    console.log("resetCode value:", resetCode);
    try {
      await axios.post("https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode" ,
      { resetCode : resetCode }
     );
     setStep(3)
    } catch (error) {
      console.log(error.response.data.message);
      
    }
    
  }

  async function resetPass() {
    await axios.put("https://ecommerce.routemisr.com/api/v1/auth/resetPassword" , 
      {
        email,
        newPassword
      }
    )
    toast("Password changed successfully");
    navigate("/login")
  }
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
                <h2 className='text-4xl text-center font-bold'>Reset Your Password</h2>
                <p className='text-lg text-center text-gray-700'>Don't worry, it happens to the best of us. We'll help you get back into your account in no time.</p>
                <div className=' flex justify-center items-center space-x-9'>
                  <div className='flex items-center justify-center space-x-2 text-gray-400 '>
                    <i class="fa-solid text-sm text-orange-500 fa-envelope"></i>
                    <p>Email Verification</p>
                  </div>
                  <div className='flex items-center justify-center space-x-2 text-gray-400 '>
                    <i class="fa-solid text-sm text-orange-500 fa-shield-halved"></i>
                    <p>Secure Reset</p>
                  </div>
                  <div className='flex items-center justify-center space-x-2 text-gray-400 '>
                    <i class="fa-solid text-sm text-orange-500 fa-lock"></i>
                    <p>Encrypted</p>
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
                      <h1 className='text-2xl font-bold text-gray-800'>Forgot Password?</h1>
                      <p className='text-gray-600'>No worries, we'll send you a reset code</p>
                    </div>
                    <div className='flex flex-row justify-center items-center  py-10'>
                      <div className='w-10 h-10 mx-2 rounded-full justify-center flex items-center text-sm font-bold transition-all duration-300 ring-4 ring-orange-100 bg-orange-400 text-white'>
                        {step === 2 || step === 3 ? <i class="fa-solid fa-check"></i> : <i class="fa-solid fa-envelope"></i>}
                      </div>
                      <div className={`w-16 h-0.5 ${step === 2 || step === 3 ? "bg-orange-400" : "bg-gray-200"} `}></div>
                      <div className={`w-10 h-10 mx-2 rounded-full justify-center flex items-center text-sm font-bold transition-all duration-300 ${step === 2 || step === 3 ? "bg-orange-400 text-white ring-4 ring-orange-100" : "bg-gray-100 text-gray-400"} `}>
                        { step === 3 ? <i class="fa-solid fa-check"></i> : <i class="fa-solid fa-key"></i>}
                      </div>
                      <div className={`w-16 h-0.5 ${step === 3 ? "bg-orange-400" : "bg-gray-200"} `}></div>
                      <div className={`w-10 h-10 mx-2 rounded-full justify-center flex items-center text-sm font-bold transition-all duration-300 ${step === 3 ? "bg-orange-400 text-white ring-4 ring-orange-100" : "bg-gray-100 text-gray-400"} `}>
                        <i class="fa-solid fa-lock"></i>
                      </div>
                    </div>

                    <div className=''>
                      
                    {step === 1 && (
        <>
          <h2 className='text-left my-1 ml-1'>Enter Your Email</h2>
          <input
          className=' w-full rounded-xl border-1 border-gray-400 focus:border-gray-400 px-6 py-2'
          onChange={(e) => setEmail(e.target.value)} />
          <button 
          className='btn bg-orange-400 text-white font-bold w-full hover:bg-orange-500 transition-all rounded-xl my-3' 
          onClick={sendEmail}>Send Code</button>
        </>
      )}

      {step === 2 && (
        <>
          <h2 className='text-left my-1 ml-1'>Enter Reset Code</h2>
          <input 
          className=' w-full rounded-xl border-1 border-gray-400 focus:border-gray-400 px-6 py-2'
          type='text' onChange={(e) => setResetCode(e.target.value)} />
          <button 
          className='btn bg-orange-400 text-white font-bold w-full hover:bg-orange-500 transition-all rounded-xl my-3' 
          onClick={verifyCode}>Verify</button>
        </>
      )}

      {step === 3 && (
        <>
          <h2 className='text-left my-1 ml-1'>Enter New Password</h2>
          <input
            className=' w-full rounded-xl border-1 border-gray-400 focus:border-gray-400 px-6 py-2'
            type="password"
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <button 
          className='btn bg-orange-400 text-white font-bold w-full hover:bg-orange-500 transition-all rounded-xl my-3' 
          onClick={resetPass}>Reset Password</button>
        </>
      )}
      <Link to={"/login"} 
          className='  text-orange-400 font-bold w-full hover:text-orange-500 transition-all rounded-xl my-3' 
          onClick={resetPass}> <i class="fa-solid fa-arrow-left"></i> Back to Sign In</Link>
            <hr className='my-3' />
              
            
                    </div>
                    <div className='pt-3'>
                      <p className='text-center'>Remember your password? <Link className='text-orange-500 font-bold ' to={"/login"}> Sign In</Link></p>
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
