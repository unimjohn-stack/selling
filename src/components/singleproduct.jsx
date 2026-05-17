import React from 'react'
import img1 from '../assets/2.jpg'

const singleproduct = () => {
  return (
    <div>
        <div className='featured'>
            <h6>Awesome Products</h6>
            <h2>Featured Products</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.  Repudiandae nostrum natus <br />excepturi fuga ullam  accusantium vel ut eveniet <br /> aut consequatur laboriosam ipsam.</p>
        </div>
        <div className='single-product'>
            <div className='single-product-img'>
            <img src={img1} className='product-img' alt = ""></img>    
            </div>
            <div className='single-product-details'>
                <h3>About this Product</h3>
                <p>Et tempora id nostrum saepe amet doloribus deserunt totam officiis cupiditate asperiores quasi accusantium voluptatum dolorem quae sapiente voluptatem ratione odio iure blanditiis earum fuga molestiae alias dicta perferendis inventore! <br></br>
                <br />
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus soluta assumenda sed optio, error at?</p>
                <h4>Price:</h4>
                <span>
                    <p><s>₦80,000</s></p> <p><b>₦50,000</b></p>
                </span>
                <button className='btn1'>View Details</button>
                <button className='btn2'>Add To Cart</button>

            </div>
        </div>
    </div>
  )
}

export default singleproduct