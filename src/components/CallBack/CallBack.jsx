import React, { useState } from 'react'  
import classes from './callBack.module.css'

export default function CallBack() {
  const[search , setSearch] = useState(null)
  const[username , setUsername] = useState(null)
  return (
    
      <>
      <section className='py-20 text-center'>
        <div className="container mx-auto">
            <h1 className='text-3xl text-center mb-14'>callback</h1>
            <input
            onChange={(e)=> setSearch(e.target.value)}
             type="search"
             id='deafult-search'
             className="mb-4 block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 focus:ring-blue-500"
              />
              <h1 className='text-2xl mb-10'>search value: {search}</h1>
              <h1 className='text-2xl mb-4'>username 2 : {username}</h1>
              <button
              onClick={(e)=> setUsername(e.target.value)}
              className="bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-800 focus:outline-none"
              > change username</button>
            
        </div>
      </section>
      </>
    
  )
}
