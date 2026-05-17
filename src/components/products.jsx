import React from 'react'
import Cards from './cards'
import img1 from '../assets/1.jpg'
import img2 from '../assets/2.jpg'
import img3 from '../assets/3.jpg'
import img4 from '../assets/4.jpg'
import img5 from '../assets/5.jpg'
import img6 from '../assets/6.jpg'

const products = () => {
  return (
    
    <div className='Products-1'>
      <div className='product-intro'>
        <h6>Popular Products</h6>
        <h2>Our Products</h2>
        <p>Lorem ipsum dolor sit amet  consectetur adipisicing elit. <br /> Ex recusandae tempora magnam esse qui sed?</p>
      </div>
      <div className='Card-container'>
        <span>
          <Cards img={img1}/>
          <Cards img={img2}/>
          <Cards img={img3}/>
        </span>
        <span>
          <Cards img={img4}/>
          <Cards img={img5}/>
          <Cards img={img6}/>
        </span>
      </div>
    </div>
  )
}

export default products