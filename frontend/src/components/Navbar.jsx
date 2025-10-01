import React from 'react'
import Button from './Button'

const Navbar = () => {
  return (
    <>
      <nav className='flex justify-between p-6 mb-5 pt-10'>
        <a href="#">Stock-Prediction-Model</a>
        <div>
          <Button text='LogIn' class="px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          &nbsp;
          <Button text='Register' class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        </div>
      </nav>
    </>
  )
}

export default Navbar
