import PropTypes from 'prop-types'
import Ract from 'react'
import Bookmark from '../Bookmark/Bookmark';
function Bookmarks({bookmarks,readingTime}) {

  return (
    <div className='md:w-1/3 bg-gray-200  -200 ml-4 p-4 rounded-xl mt-1' >
       <div className='bg-amber-50 m-2 p-2 align-middle rounded-2xl'> <h1 className='text-center'>Time Spent on Reading : {readingTime}</h1></div>
        <h2 className='text-2xl text-center'>Bookmarks:{bookmarks.length}</h2>
       {
        bookmarks.map(bookmark=><Bookmark bookmark={bookmark}></Bookmark>)
       }
    </div>
  )
}
Bookmarks.propTypes= {
  bookmarks: PropTypes.array.isRequired,
}

export default Bookmarks;