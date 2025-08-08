import React from 'react'
import { BiEnvelope } from 'react-icons/bi'

const Contact = () => {
  return (
    <div className='p-10 m-20 flex flex-col justify-evenly items-center gap-10 border rounded-tl-[150px] rounded-3xl h-[500px] relative bg-[#F4F1FF]'>
        <img src="src/assets/Group 77.svg" alt="Logo" className='absolute -top-5 -right-5 z-10'/>
        <img src="src/assets/Group 42.svg" alt="Cirlces" className='absolute bottom-0 left-32 w-1/4 fill-white'/>
        <img src="src/assets/Group 42-1.svg" alt="Cirlces" className='absolute top-0 right-0 fill-white'/>
        <h1 className='text-5xl font-poppins font-bold w-3/4 text-center text-[#181E4B] z-50'>
            Subscribe to get information, latest news and other
            interesting offers about Jadoo
        </h1>

        <div className='w-full flex justify-center items-center gap-10 z-50'>
            <div className='flex justify-between items-center p-5 w-1/3 gap-5'>
                <BiEnvelope size={50} color='gray'/>
                <input type="text" className='flex-1 border rounded-3xl focus:outline-none p-3' placeholder='Add your Email Here'/>
            </div>
            <button className='border rounded-full px-5 py-3 text-white bg-red-400'>
                Subscribe
            </button>
        </div>
    </div>
  )
}

export default Contact