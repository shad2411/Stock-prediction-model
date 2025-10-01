import React from 'react'
import Button from './Button'

const Body = () => {
  return (
    <>
        <div className='h-1/2 mt-20 text-center bg-gray-900 mx-40 border rounded-2xl border-none px-7 py-5'>
          <h2 className='pb-5 text-3xl'>Stock Prediction Application</h2>
          <p className='mb-20'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cumque iusto velit error nemo aspernatur beatae sint id itaque sapiente dolorem quae, at odio facilis non reprehenderit dolorum, labore possimus cupiditate officiis laboriosam unde fugit! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque, voluptas.</p>
          <Button text='LogIn Now' class="px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none border hover:border-none focus:ring-2 focus:ring-blue-500" />
        </div>
    </>
  )
}

export default Body
