import React from 'react'  
import classes from './pageHeader.module.css'
import { Link, useLocation } from 'react-router-dom'
import useReactQuery from '../../hooks/useReactQuery';

export default function PageHeader({title, subTitle, icon, colors}) {
  const location = useLocation()

  // ✅ صح - URLSearchParams بتقرأ الـ query string صح
  const searchParams = new URLSearchParams(location.search)
  const brandId = searchParams.get("brand")
  const categoryId = searchParams.get("category")

  // نحدد إيه اللي موجود في الـ URL
  const filterId = brandId || categoryId
  const filterType = brandId ? "brand" : categoryId ? "category" : null

  // pageName من الـ pathname زي "products" أو "brands"
  const pageName = location.pathname.replace("/", "")

  // جيب الـ brands أو categories حسب نوع الـ filter
  const { data: brandsData } = useReactQuery(
    "https://ecommerce.routemisr.com/api/v1/brands",
    "brands"
  )
  const { data: categoriesData } = useReactQuery(
    "https://ecommerce.routemisr.com/api/v1/categories",
    "categories"
  )

  // ابحث عن الاسم في الـ data الصح
  const filterName = filterType === "brand"
    ? brandsData?.find(a => a._id === filterId)?.name
    : categoriesData?.find(a => a._id === filterId)?.name

  return (
    <div>
      <>
      <section className={`{${classes.pageHeader}} font-exo`}>
        <div className=" ">
            <div className={`${colors}'w-full py-4 shadow-md'`}>
              <div className='p-4 px-4 text-white/70'>
                
          {/* Home دايماً موجود */}
          <span key={"home"}>
            <i className="fa-solid fa-arrow-right"></i>
            <Link className='px-1 text-sm hover:text-white transition-all' to={"/"}>
              home
            </Link>
          </span>

          {/* اسم الصفحة زي products أو brands */}
          {pageName && (
            <span key={pageName}>
              <i className="fa-solid fa-arrow-right"></i>
              <a className='px-1 text-sm hover:text-white transition-all' href={`/${pageName}`}>
                {pageName}
              </a>
            </span>
          )}

          {/* اسم الـ brand أو category لو موجود في الـ URL */}
          {filterName && (
            <span key={filterId}>
              <i className="fa-solid fa-arrow-right"></i>
              <Link className='px-1 text-sm hover:text-white transition-all' to={location.pathname + location.search}>
                {filterName}
              </Link>
            </span>
          )}

              </div>
              <div className='flex items-center px-4'>
                <div className='p-4 w-16 h-16 text-white text-3xl bg-white/20 rounded-2xl backdrop-blur-sm flex items-center justify-center   shadow-xl ring-1 ring-white/30'>
                  {icon}
                </div>
                <div className='px-3'>
                  <h2 className='text-4xl font-extrabold   my-1 text-white'>{filterName || pageName}</h2>
                  <p className='text-white/80'>{subTitle}</p>
                </div>
              </div>
            </div>
            
        </div>
      </section>
      </>
    </div>
  )
}