import React from 'react'

export default function Bookmark({bookmark}) {
    const{title}=bookmark;
  return (
    <div className='bg-gray-50 p-4 m-4 border-2 border-amber-300 rounded-2xl'>
        <h3 >{title}</h3>
    </div>
  )
}


