import React, { useEffect, useRef, useState } from 'react'
import Hero from '../components/hero'
import Products from '../components/products'
// import Hero from './hero'
// import Products from './products'
// import Banner from './banner'
// import Singleproduct from './singleproduct'

const home = () => {
  //    getter   setter    hook     initial-Value
  const [name, setName] = useState('John Doe');
  const nameRef = useRef()
  const handleChange = () => {
    // setName('Marilyn Monroe');
    setName(nameRef.current.value);
  }

  useEffect(() => {
    alert('This is working')
  }, [])
  return (
    <div>
        <Hero />
        {/* <Products /> */}
        <div className='homies'>
        <h1>This is the Home Page</h1>
        <p>My name is {name}</p>
        <input type='text' ref={nameRef} placeholder='Enter your fav...'></input>
        <button onClick={handleChange}>Change</button>
        </div>
    </div>
  )
}

export default home
