import React from 'react'
import Navbar from '../Components/Navbar'

const Favorite = () => {
  return (
    <>
    <Navbar/>
      <div className="px-8 py-4 h-screen dark:bg-gray-800">
        <h3 className='text-white text-2xl font-bold'>Yours Favorite</h3>
      </div>
    </>
  )
}

export default Favorite
