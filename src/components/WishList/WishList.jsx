import React, { useContext, useState } from 'react';
import classes from './wishList.module.css';
import { WishListContext } from '../../context/WishListContext';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { motion } from "framer-motion"; // أزلت stagger لأنه غير مستخدم

export default function WishList() { // اسم المكون بحرف كبير

  const { numOfWishItems, wishList, removeFromWish } = useContext(WishListContext); // أزلت غير المستخدم
  const { cartDetails, addToCart } = useContext(CartContext);
  const [loadingProductId, setLoadingProductId] = useState(null);

  const isProductInCart = (productId) => {
    if (!cartDetails?.products) return false;
    return cartDetails.products.some(item => item.product._id === productId);
  };

  async function addProductToCart(productId) {
    setLoadingProductId(productId);
    const res = await addToCart(productId);
    if (res.status === "success") {
      setTimeout(() => {
        setLoadingProductId(null);
      }, 500); // تم تبسيط الـ setTimeout
    } else {
      setLoadingProductId(null);
    }
  }

  return (
    <div>
      <section className={`${classes.wishList} font-exo`}>
        <div className='p-3 py-4'>
          {wishList && numOfWishItems > 0 ? (
            // حالة وجود منتجات في الـ Wishlist
            <>
              {/* العنوان */}
              <div className="flex justify-between items-center">
                <div className='flex items-center'>
                  <div className="flex items-center justify-center w-12 h-12 bg-orange-500 text-white rounded-xl">
                    <i className="fa-solid text-3xl fa-heart"></i>
                  </div>
                  <div className='pl-3'>
                    <h2 className="font-bold text-3xl">My Wishlist</h2>
                    <p className="text-gray-500 font-semibold">
                      <span>{numOfWishItems}</span> items Saved
                    </p>
                  </div>
                </div>
                <Link to={"/"} className="px-4 py-2 hover:bg-yellow-50 rounded-xl transition-all flex items-center text-orange-500 gap-2">
                  <i className="fa-solid text-sm fa-bag-shopping"></i>
                  <p>Continue Shopping</p>
                </Link>
              </div>

              {/* جدول المنتجات - تم نقله داخل نفس الشرط وبنيته سليمة */}
              <div className='px-4 py-3'>
                <div className='bg-white rounded-2xl border-gray-100 overflow-hidden'>
                  <motion.div
                    initial={{ opacity: 0, y: -40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full text-sm text-left rtl:text-right"
                  >
                    {/* Header - يظهر فقط على الشاشات المتوسطة فأكبر */}
                    <div className="hidden md:grid grid-cols-12 gap-4 text-gray-600 px-6 py-4 bg-gray-50 border-b border-gray-100 text-medium font-semibold text-gray-500">
                      <div className='col-span-6'>Product</div>
                      <div className='col-span-2 text-center'>Price</div>
                      <div className='col-span-2 text-center'>Status</div>
                      <div className='col-span-2 text-center'>Action</div>
                    </div>

                    {/* تكرار المنتجات */}
                    {wishList.map((product) => {
                      const inCart = isProductInCart(product._id);
                      return (
                        <div key={product._id} className='grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:px-6 md:py-5 items-center hover:bg-gray-50/50'>
                          {/* عمود المنتج */}
                          <div className='md:col-span-6 flex items-center gap-4'>
                            <Link to={`/product-details/${product.id}/${product.category._id}`} className='w-20 h-20 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden flex-shrink-0'>
                              <img className='w-full h-full object-contain p-2' src={product.imageCover} alt={product.title} />
                            </Link>
                            <div className='space-y-2'>
                              <Link to={`/product-details/${product.id}/${product.category._id}`} className='font-bold hover:text-red-600 transition-all line-clamp-1'>
                                {product.title}
                              </Link>
                              <p className='text-base text-gray-600'>{product.brand?.name}</p>
                            </div>
                          </div>

                          {/* عمود السعر */}
                          <div className='md:col-span-2 flex md:justify-center items-center gap-2'>
                            <span className='md:hidden text-sm text-gray-500'>Price:</span>
                            <div className='text-right md:text-center'>
                              <p className='font-bold text-base'>{product.price} EGP</p>
                            </div>
                          </div>

                          {/* عمود الحالة */}
                          <div className='md:col-span-2 flex md:justify-center'>
                            <span className='md:hidden text-sm text-gray-500 mr-2'>Status:</span>
                            {inCart ? (
                              <div className='inline-flex gap-2 px-3 py-1 font-bold rounded-full text-xs bg-yellow-50 text-red-700'>
                                <span><i className="fa-solid pr-2 fa-cart-shopping"></i> In Cart</span>
                              </div>
                            ) : (
                              <div className='inline-flex gap-2 px-3 py-1 font-bold rounded-full text-xs bg-yellow-50 text-red-700'>
                                <span className='flex items-center'>
                                  <div className='w-1.5 h-1.5 rounded-full mr-1 bg-yellow-300'></div>
                                  In Stock
                                </span>
                              </div>
                            )}
                          </div>

                          {/* عمود الأزرار */}
                          <div className='md:col-span-2 flex items-center gap-2 md:justify-center'>
                            {inCart ? (
                              <Link
                                className='px-4 py-2 rounded-lg flex items-center text-nowrap text-black bg-gray-100 hover:bg-gray-200 transition-all'
                                to={"/cart"}
                              >
                                <i className="fa-solid text-red-500 text-xs pr-2 fa-check"></i>
                                View Cart
                              </Link>
                            ) : (
                              <button //  تغيير Link إلى button للدالة
                                className='px-4 py-2 rounded-lg whitespace-nowrap flex items-center text-white bg-orange-500 hover:bg-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed'
                                onClick={() => addProductToCart(product._id)}
                                disabled={loadingProductId === product._id}
                              >
                                {loadingProductId === product._id ? (
                                  <>
                                    <i className="fa-solid mr-2 fa-spinner fa-spin"></i>
                                    <span className='font-bold'>Loading...</span>
                                  </>
                                ) : (
                                  <>
                                    <i className="fa-solid text-white text-xs mr-1 fa-cart-shopping"></i>
                                    <span className='font-bold'>Add To Cart</span>
                                  </>
                                )}
                              </button>
                            )}

                            {/* زر الحذف من الـ Wishlist */}
                            <button 
                              onClick={() => removeFromWish(product._id)}
                              className='w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 hover:border-red-200 transition-all'
                              aria-label="Remove from wishlist"
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                </div>
              </div>
            </>
          ) : (
            // حالة عدم وجود منتجات في الـ Wishlist
            <section className={`${classes.notFound}`}>
              <div className="py-5 px-3">
                <div className='flex justify-center items-center py-4'>
                  <div className='relative text-orange-500 w-56 h-32 rounded-lg bg-gradient-to-tl from-red-100/50 to-orange-50 shadow-md border border-orange-200 flex justify-center items-center'>
                    <i className="fa-solid text-7xl fa-heart"></i> {/* تغيير الأيقونة لتناسب الـ wishlist */}
                  </div>
                </div>
                <div className='bg-white rounded-md flex flex-col items-center justify-center'>
                  <p className='text-3xl md:text-5xl font-extrabold text-center py-4'>Your Wishlist is Empty</p>
                  <p className='text-xl md:text-2xl font-bold text-gray-400'>Save your favorite items here!</p>
                </div>
                <div className='flex flex-col sm:flex-row justify-center items-center gap-4 py-4'>
                  <Link to={"/"} className='btn py-3 px-10 rounded-lg bg-orange-500 hover:bg-orange-600 transition-all hover:scale-105 text-white font-bold'>
                    <i className="fa-solid pr-2 fa-house"></i> Go To HomePage
                  </Link>
                  <Link to={"/products"} className='btn py-3 px-10 rounded-lg bg-black hover:bg-gray-800 transition-all hover:scale-105 text-white font-bold'>
                    <i className="fa-solid pr-2 fa-arrow-left"></i> Go To Products
                  </Link>
                </div>
              </div>
            </section>
          )}
        </div>
      </section>
    </div>
  );
}