import React from 'react'

const Footer = () => {
  return (
    <div className='bg-gray-950 text-white flex items-center justify-center  px-4 h-16'>
        <p className='text-center '>
            Get Me a Chai &copy; {new Date().getFullYear()}
        </p>
    </div>
  )
}

export default Footer