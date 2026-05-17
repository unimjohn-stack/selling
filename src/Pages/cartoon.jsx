import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'

const cartoon = () => {
    const [rick, setRick] = useState('Hello Rick');

    useEffect(() => {
        getCartoon()
    }, [])

    const getCartoon = async() => {
        await axios.get('https://rickandmortyapi.com/api/character/108').then(res => {
            console.log(res.data)
            setRick(res.data)
        }).catch(err => {
            console.log(err);
        })
    }
  return (
    <div>
        {rick ? (
        <div class="card">
            <img src={rick.image} class="card-img-top" alt="..."/>
                <div class="card-body">
                    <h5 class="card-title">{rick.name}</h5>
                    <p class="card-text">{rick.status} {rick.gender} {rick.species} who is an {rick.type} with identification number {rick.id}</p>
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