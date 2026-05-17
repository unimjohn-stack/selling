// import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'

const about = () => {
  const [post, setPost] = useState('')

  useEffect(() => {
    getPosts()
  }, [])
  const getPosts = async () => {
    await axios.get('https://jsonplaceholder.typicode.com/posts').then(res => {
      const allPosts = res.data;
      console.log(allPosts);

      const info = allPosts.map(val => (
        <table className='table'>
          <tr>
            <th>ID</th>
            <th>TITLE</th>
            <th>BODY</th>
          </tr>
          <tr>
            <td>{val.id}</td>
            <td>{String(val.title).slice(0, 50)}</td>
            <td>{String(val.body).slice(0, 50)}</td>
          </tr>
        </table>
      ))
      setPost(info)
      }).catch(err => {
        console.log(err)
    })
  }
  return (
    <div className='about'>
        {post}
        <h1>This is the ABOUT page</h1>
        <button onClick={getPosts}> Get Posts </button>
    </div>
  )
}

export default about