import React from 'react'  
import classes from './prevArrow.module.css'

export default function prevArrow(props) {
  const {onClick} = props
  return (
    <div>
      <>
      <section className={`{${classes.prevArrow}}`}>
        <div onClick={onClick} className="absolute top-1/2 left-4 w-12 h-12 rounded-full z-20 cursor-pointer -translate-y-1/2 bg-white/80 hover:bg-white flex justify-center items-center shadow-md">
          <i class="fa-solid text-2xl fa-arrow-left"></i>
        </div>
      </section>
      </>
    </div>
  )
}
