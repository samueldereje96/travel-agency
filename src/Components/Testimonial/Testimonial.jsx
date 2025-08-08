import React, { useState } from 'react'
import data from './data'

const Testimonial = () => {

  const [current, setCurrent] = useState(1)
  return (
    <div className='flex justify-between items-center mx-10 p-10'>
        <div className='w-1/2 space-y-10'>
            <p className='font-poppins text-xl text-gray-500 font-bold'>TESTIMONIAL</p>
            <h1 className='font-volkhov text-5xl text-[#181E4B] font-extrabold w-3/4'>What People Say About Us</h1>

            {/* <div className='w-5 h-5 rounded-full bg-[#181E4B]' ></div>
                <div className='w-5 h-5 rounded-full bg-gray-300' ></div>
                <div className='w-5 h-5 rounded-full bg-gray-300' ></div>
             */}

            <div className='flex justify-start items-center gap-5'>
              {
                data.map(item => (
                  <div className= {current === parseInt(item.id) ? 'w-5 h-5 rounded-full bg-[#181E4B]' : 'w-5 h-5 rounded-full bg-gray-300'} onClick={() => setCurrent(parseInt(item.id))}></div>
                  
                 
                ))
              }
                
            </div>
        </div>
        <div className='w-1/2 flex justify-center items-center'>
            <div className='flex justify-center items-center'>
              {
                data.map(item =>(
                  (
                    current === parseInt(item.id)
                    ?
                    <div key={item.id} className='border rounded-3xl p-5 w-1/2 relative'>
                      <img src="/src/assets/Image.svg" alt="" className='absolute -top-10 -left-10'/>
                      <div className='w-full font-poppins text-justify text-gray-500'>"{item.comment}"</div>
                      <br />
                      <h1 className='text-2xl font-bold font-poppins'>{item.name}</h1>
                      <p className='font-poppins text-gray-500'>{item.desc}</p>
                    </div>
                    :
                    ""
                  )
                  
                ))
              }
            </div>
        </div>
        
    </div>
  )
}

export default Testimonial