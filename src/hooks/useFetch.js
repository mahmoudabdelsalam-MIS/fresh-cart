import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function useFetch(API_URL) {
    const[data , setData] = useState(null)
  const[apiError , setApiError] = useState(null)
  const[isLoading , setIsLoading] = useState(false)
  async function getData() {
    setIsLoading(true)
    try {
      const {data} = await axios.get(API_URL)
      console.log("Data" , data.data);
      setData(data.data)
      setApiError(null)
    } catch (error) {
      console.log(error);
      setData(null)
      setApiError(error.response.data.message)
    }
    finally{
      setIsLoading(false)
    }
      
  }
  useEffect(()=>{
    document.title = "product Page"
      getData()
  }, [])
  
return {data , apiError , isLoading};
}

