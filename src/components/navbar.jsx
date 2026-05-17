import React from 'react'
import { Link } from 'react-router-dom'

const navbar = () => {
  return (
    <div>
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
            <div class="container-fluid">
                <a class="navbar-brand" href="#"><h2>Selling</h2></a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div class="navbar-nav">
                        {/* <link className='nav-link' to='/'>Home</link> */}
                        <Link class='nav-link' to='/'>Home </Link>
                        <a class="nav-link" href="#">Contact</a>
                        <Link class='nav-link' to='/contact'>Products</Link>
                        {/* <Link class='nav-link' to='/about'>About</Link> */}
                        {/* <link className='nav-link' to='/about'>About Us</link> */}
                        {/* <Link className='nav-link' to='/cartoon'>Cartoon</Link> */}
                        {/* <Link className='nav-link' to='/advert'>Advert</Link> */}
                        <Link className='nav-link' to='/fakestore'>Fake Store</Link>
                        {/* <Link className='nav-link' to='/fakeproducts'>Fake Products</Link> */}
                        {/* <Link className='nav-link' to='/loading'>Loading</Link> */}
                        <a class="nav-link" href="#">Specials</a>
                        <a class="nav-link" href="#">Testimonials</a>
                        <a class="nav-link" href="#">Blog</a>
                        
                        {/* <link className='nav-link' to='/contact'>Contact</link> */}
                        {/* <a class="nav-link disabled" aria-disabled="true">Disabled</a> */}
                    </div>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default navbar