// pages/Home.jsx
import React from 'react'
import Hero from '../components/Hero'
import NewArrivals from '../components/NewArrivals'
import BestSellers from '../components/BestSellers'
import Features from '../components/Features'

const Home = ({ addToCart }) => {
  return (
    <div>
      <Hero />
      <Features />
      <NewArrivals addToCart={addToCart} />
      <BestSellers addToCart={addToCart} />
    </div>
  )
}

export default Home