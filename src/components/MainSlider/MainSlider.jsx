import React from 'react'  
import classes from './MainSlider.module.css'
import Slider from "react-slick";
import img1 from "../../assets/images/grocery-banner-2.jpeg"
import img2 from "../../assets/images/grocery-banner.png"

import slide1 from "../../assets/images/slider-image-1.jpeg"
import slide2 from "../../assets/images/slider-image-2.jpeg"
import slide3 from "../../assets/images/slider-image-3.jpeg"
import NextArrow from "../NextArrow/NextArrow"
import PrevArrow from "../PrevArrow/PrevArrow"
import { motion, stagger } from "framer-motion";
import { Link } from 'react-router-dom'


export default function MainSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows : true,
    autoplay: false,
    nextArrow:<NextArrow/>,
    prevArrow:<PrevArrow/>
  };

  const images = [
    {
      head:"Fresh Products Delivered to your Door",
      paragraph:'Get 20% of your first order',
      btn1:"Shop Now",
      btn2:"View Deals",
      src: slide1 ,
      label: "image 1",
    },
    {
      head:"Premium Quality Guaranted",
      paragraph:'Fresh from farm to your table',
      btn1:"Shop Now",
      btn2:"Learn More",
      src: slide2 ,
      label: "image 2",
    },
    {
      head:"Fast & Free Delivary",
      paragraph:'same day delivary available',
      btn1:"Order Now",
      btn2:"Delivary Info",
      src: slide3 ,
      label: "image 3",
    },
  ]
  const container = {
    hidden:{},
    show:{
      transition:{
        staggerChildren: 0.3
      }
    }
  }
  const item ={
    hidden:{opacity:0 , y:40},
    show:{opacity:1 , y:0,
      transition: { duration: 0.8 }
    },
     

  }


  return (
    
      <>
      <section className=''>
        <div className=" mx-auto">

            <div className="flex">
              <div className="w-full relative">
                
                <Slider {...settings}>
                  {images.map((img , index)=>(
                    <div key={index} className='relative w-full font-exo'>
                    <img  className='h-[400px] w-full' src={img.src} alt={img.label} />
                    <div className='absolute inset-0 h-full w-full p-4 bg-gradient-to-r from-green-500/90 to-green-400/50 flex flex-col justify-center items-center text-white'>
                    <motion.div variants={container} initial={"hidden"} whileInView={"show"} className='container h-full content-center p-16'>
                      <motion.h2 variants={item} className='text-white font-bold text-3xl mb-3 max-w-96'>{img.head}</motion.h2>
                      <motion.p  variants={item}  className='mb-3 font-extralight'>{img.paragraph}</motion.p>
                      <motion.div variants={item}  className='flex'>
                        <Link  to={'/products'} className='btn bg-red-100 py-2 px-4  shadow-md hover:shadow-lg hover:bg-blue-50 hover:text-black font-bold hover:scale-105 transition-all duration-300 rounded-lg'>{img.btn1}</Link>
                        
                        <a href="" className='btn ml-2 py-2 px-4 text-white shadow-md hover:shadow-lg hover:border-white/50 border-white/50 font-bold hover:text-black hover:scale-105 transition-all duration-300 rounded-lg'>{img.btn2}</a>
                      </motion.div>
                    </motion.div>
                    </div>
                    </div>
                  ))}
                  
                </Slider>
                
              </div>

            </div>
        </div>
      </section>
      </>
    
  )
}
