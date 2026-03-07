import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import axios from "axios";
import { toast } from "react-toastify";

export const WishListContext =  createContext(null);

export default function WishListContextProvider({children}){
    const [wishList , setWishList] = useState([]) //دي الاستيت الي هتشيل المنتجات 
    const { authToken , userId} = useContext(AuthContext);
    const [numOfWishItems, setNumOfWishItems] = useState(0);
    const [wishId, setWishId] = useState(null);

    const headers = {
  token: authToken,
};

    
    
    const API_URL = "https://ecommerce.routemisr.com/api/v1/wishlist";



    async function getWishDetails() {
        try {
            const {data} = await axios.get(API_URL , {headers})
            console.log(data);
            if (data.status === "success") {
                setNumOfWishItems(data.count)
                setWishList(data.data)
                setWishId(data.WishId)
                return data
            }
            
        } catch (error) {
            console.log(error);
            return error
        }
    }
    

    async function addToWishList(productId) {
        try {
      const { data } = await axios.post(API_URL, { productId }, { headers });
      if (data.status === "success") {
        await getWishDetails();
      }

      return data;
    } catch (error) {
      console.log(error);
      return error;
    }
    }

    async function removeFromWish(productId) {
  try {
    const { data } = await axios.delete(`${API_URL}/${productId}`, {
      headers,
    });

    if (data.status === "success") {
      await getWishDetails(); //لتحديث المنتجات عند الحذف يتحذف من قدام عينك
      toast("Product Removed ")
    }

    return data;
  } catch (error) {
    console.log(error);
    return error;
  }
}


    useEffect(() =>{
        if (authToken) {
      getWishDetails()
        }else{
            setWishList([])
            setNumOfWishItems(0)
            setWishId(null)
        }
    } , [authToken])


    return ( 
    <WishListContext.Provider
    value={{
        numOfWishItems,
        wishList,
        getWishDetails,
        addToWishList,
        removeFromWish,
        
    }}
    >
        {children}
    </WishListContext.Provider>
    )
}



