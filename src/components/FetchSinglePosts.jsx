import React, { useEffect, useState } from 'react'
import axios from 'axios'

const FetchSinglePosts = () => {
    const[post,setPost]=useState({})
    const[id,setId]=useState(0)
    const[buttonClick,setButtonClick]=useState(0)
    useEffect(()=>{
        axios.get(`https://jsonplaceholder.typicode.com/posts/${buttonClick}`)
        .then((res)=>setPost(res.data))
        .catch((err)=>console.log(err)
        )
    })
    const handleClick=()=>{
        setButtonClick(id)
    }
  return (
    <div>
      <input type="number" onChange={(e)=>setId(e.target.value)}/>
      <button onClick={handleClick}>Fetch</button>
      <h1>{post.title}</h1>
    </div>
  )
}

export default FetchSinglePosts
