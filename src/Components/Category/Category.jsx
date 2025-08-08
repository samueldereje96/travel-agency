import React from 'react'
import data from './data'

const Category = () => {
  return (
    <div className='relative m-10 p-10 font-poppins'>
        <img src="/src/assets/Group 4.svg" alt="Decore" className='absolute top-0 right-0' />

        <p className='font-poppins text-xl text-center text-gray-500 font-bold'>CATEGORY</p>
        <h1 className='font-volkhov text-5xl text-center text-[#181E4B] font-extrabold'>We Offer Best Services</h1>
        <div className='flex justify-between items-center w-full mt-10 gap-5'>

          {
            data.map(item => (
              <div key={item.id} className='flex flex-col justify-center items-center w-[400px] h-[400px] rounded-3xl hover:border gap-5 hover:shadow-2xl p-3 bg-white hover:z-10'>
                <img src={item.imgURL} alt="icon" className='w-20 h-20' />
                <h3 className='text-3xl font-bold'>{item.title}</h3>
                <p className='text-lg w-3/4'>{item.content}</p>
              </div>
            ))
          }
        </div>
        <img src="/src/assets/Rectangle 157.svg" alt="rect" className='absolute left-[450px] bottom-6 -z-10'/>
    </div>
  )
}

export default Category