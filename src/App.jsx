import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Hero from './components/hero'
import Products from './components/products'
import Banner from './components/banner'
import Singleproduct from './components/singleproduct'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/home'
import About from './Pages/about'
import Contact from './components/contact'
import Footer from './components/footer'
import Cartoon from './Pages/cartoon'
import Advert from './Pages/advert'
// import comsumeAPI from './Pages/comsumeAPI'
import Fakestore from './Pages/fakestore'
import Fakeproducts from './Pages/fakeproducts'
import Loading from './Pages/loading'

function App() {
  const [count, setCount] = useState(0)


  return (
    <>
     <Navbar/>
     <Routes>
     <Route path='/' element={<Home />} />  
     <Route path='/about' element={<About />} />
     <Route path='/cartoon' element={<Cartoon/>} />
     <Route path='/advert' element={<Advert/>} />
     {/* <Route path='/comsumeAPI' element={<comsumeAPI/>} /> */}
     <Route path='/fakestore' element={<Fakestore/>} />
     <Route path='/fakeproducts' element={<Fakeproducts/>} />
     <Route path='/contact' element={<Contact />} />
     <Route path='/loading' element={<Loading/>} />
     </Routes>
     <Footer/>
     
    </>
  )
}

export default App
