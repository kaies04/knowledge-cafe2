import React from 'react'
import PropTypes from 'prop-types'
import Blogs from '../Blogs/Blogs';
import { FaBookmark } from "react-icons/fa";
function Blog({blog,handleAddToBookmark,handleMarkAsRead}) {
   const { id,title,cover_image ,author,author_img,reading_time,posted_date,hashtag} = blog;

  return (
    <div className='mb-20'>
      <img className='w-full mb-8 opacity-100 ' src={cover_image} alt={`Cover picture of  title ${title}`} />
      <div className='flex justify-between'>
        <div className='flex'>
          <img className='w-16 ' src={author_img}></img>
          <div className='ml-6'>
            <h3 className='text-2xl'>{author}</h3>
            <p>{posted_date}</p>
          </div>
        
        </div>
        <div>
            <span>{reading_time}mint read</span>
            <button className='ml-2' onClick={()=>handleAddToBookmark(blog)}><FaBookmark></FaBookmark></button>
        </div>

      </div>
      <h2>{title}</h2>
      <p>{hashtag}</p>
      <button  onClick={()=>handleMarkAsRead(id,reading_time)}>Mark As Read</button>
    </div>
  )
}

Blog.propTypes = {
  blog: PropTypes.object.isRequired,
}

export default Blog;

// "id": "5",
//     "title": "Creating a Balanced Lifestyle in a Busy World",
//     "cover_image": "https://i.ibb.co.com/S7sLyDf7/cover-5-jpg.jpg",
//     "author": "Ava Thompson",
//     "author_img": "https://i.ibb.co.com/Zpb4fyNx/profile.png",
//     "posted_date": "2025-08-08",
//     "reading_time": 4,
//     "hashtag": "#lifestyle"