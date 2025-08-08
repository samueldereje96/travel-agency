import React from 'react'
import data from './data'
import { FaLocationArrow } from 'react-icons/fa'

const Destination = () => {
  return (
    <div id = "Destinations"className='relative my-10 p-10 font-poppins'>
        <img src="/src/assets/Spiral.svg" alt="Decore" className='absolute bottom-0 right-0' />

        <p className='font-poppins text-xl text-center text-gray-500 font-bold'>TOP SELLING</p>
        <h1 className='font-volkhov text-5xl text-center text-[#181E4B] font-extrabold'>Top Destinations</h1>
        <div className='flex justify-center items-center w-full mt-10 gap-5'>

          {
            data.map(item => (
              <div key={item.id} className='flex flex-col justify-center w-[400px] items-center gap-5'>
                <img src={item.imgURL} alt="icon" className='h-[300px]'/>
                <div className='w-1/2'>
                    <div className='flex justify-between items-center'>
                        <h3 className='text-lg font-bold'>{item.location}</h3>
                        <p className='text-lg'>{item.price}</p>

                    </div>
                    <div className='flex justify-start items-center gap-5'>
                        <FaLocationArrow />
                        <p className='text-md'>{item.day}</p>
                    </div>
                </div>
              </div>
            ))
          }
        </div>
    </div>
  )
}

export default Destination