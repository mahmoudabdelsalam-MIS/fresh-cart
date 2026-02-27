import React from 'react'  
import classes from './notFound.module.css'

export default function notFound() {
  return (
    <div>
      <>
      <section className={`{${classes.notFound}}`}>
        <div className="container mx-auto px-3">
            <h2>Not Found</h2>
            
        </div>
      </section>
      </>
    </div>
  )
}
