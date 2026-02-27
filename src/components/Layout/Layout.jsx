import { Outlet } from 'react-router-dom'
import React from 'react'  
import Navbar from "../Navbar/Navbar"
import Footer from "../Footer/Footer"
import Features from '../features/features'





export default function layout() {
  return (
    <div>
      <>
      <Navbar/>
      
        <Outlet />
        <Features/>
      <Footer/>
      </>
    </div>
  )
}
