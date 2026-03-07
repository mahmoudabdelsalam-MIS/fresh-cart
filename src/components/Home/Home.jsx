import React, { useContext } from 'react'
import classes from './Home.module.css'
import { Button } from 'flowbite-react'
import MainSlider from "../MainSlider/MainSlider";
import CategorySlider from "../CategorySlider/CategorySlider";
import RecentProduct from "../RecentProduct/RecentProduct";
import ProductDetails from '../ProductDetails/ProductDetails';
import Features2 from '../Features2/Features2'
import CardsHome from '../CardsHome/CardsHome'
import NewsLetter from '../NewsLetter/NewsLetter'



export default function Home() {



  return (
    <>
    <MainSlider />
    <Features2/>
    <CategorySlider />
    <CardsHome/>
    <RecentProduct />
    <NewsLetter/>
    </>
  )
}
