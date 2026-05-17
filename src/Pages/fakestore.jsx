import React from 'react'
import axios  from 'axios'
import { useState, useEffect } from 'react'

const fakestore = () => {
    const [fakeStore, setfakeStore] = useState([]);

    useEffect (() => {
        getfakeStore()
    }, [])

    const getfakeStore = async() => {
        await axios.get('https://fakestoreapi.com/products').then(res => {
            console.log(res.data[2])
            getfakeStore(res)
        }).catch(err => { 
            console.log(err);
        })
    }
  return (
    <div>
        {fakeStore}
        <h2>
        
        </h2>
    </div>
  )
}

export default fakestore