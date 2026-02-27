import React from 'react'  
import classes from './nextArrow.module.css'

export default function nextArrow(props) {
  const {onClick} = props
  return (
    <div>
      <>
      <section className={`{${classes.nextArrow}}`}>
        <div onClick={onClick} className="absolute top-1/2 right-4 -translate-y-1/2 z-20 bg-white/80 hover:bg-white w-12 h-12 rounded-full flex justify-center items-center shadow-md cursor-pointer">
            <i class="fa-solid text-2xl fa-arrow-right"></i>
        </div>
      </section>
      </>
    </div>
  )
}
