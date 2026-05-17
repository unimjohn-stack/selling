import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'

const cartoon = () => {
    const [advert, setAdvert] = useState(null);

    useEffect(() => {
        getAdvert()
    }, [])

    const getAdvert = async() => {
        await axios.get('https://hacker-news.firebaseio.com/v0/item/8863.json').then(res => {
            console.log(res)
            setAdvert(res.data)
        }).catch(err => {
            console.log(err);
        })
    }
  return (
    <div>
        {advert ? (
        <div class="card">
            {/* <img src={rick.image} class="card-img-top" alt="..."/> */}
                <div class="card-body">
                    <h5 class="card-title">{advert.by}</h5>
                    <p class="card-text">{advert.title}</p>
                    <p className="card-text">{advert.score}</p>
                    <p className="card-text">{advert.descendants}</p>
                    {/* <p class="card-text">{advert.title}</p> */}
                </div>
            </div>
        ) : (
            <p>Loading</p>
        )
    }
    </div>
  )
}

export default cartoon