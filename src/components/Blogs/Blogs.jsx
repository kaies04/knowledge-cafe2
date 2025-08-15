import React, { useEffect, useState } from 'react'
import Blog from '../Blog/Blog';
function Blogs({handleAddToBookmark,handleMarkAsRead}) {
const [blogs,setBlogs]=useState([]);
useEffect(()=>{
    fetch('blogs.json')
    .then(res=>res.json())
    .then(data=>setBlogs(data))
},[])

  return (
    <div className='md:w-2/3 '>
        <h2 className='text-4xl text-center text-bold'>Blogs:{blogs.length}</h2>
       {
        blogs.map(blog=><Blog blog={blog}
           handleAddToBookmark={handleAddToBookmark}
            handleMarkAsRead={handleMarkAsRead}>

            </Blog>)
       }
    </div>
  )
}

export default Blogs;