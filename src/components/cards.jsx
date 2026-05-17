import React from 'react'

const cards = ({img, title}) => {
  return (
    <div>
        <div class="card">
            <img src={img} class="card-img-top" alt="..."/>
            <div class="card-body">
                <h5 class="card-title">{title}</h5>
                <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                <span>
                <a href="#" class="btn1 btn-primary">CART</a>
                <a href="#" class="btn2 btn-primary">VIEW</a>
                </span>
            </div>
        </div>
    </div>
  )
}

export default cards