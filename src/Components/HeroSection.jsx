import React from 'react'
import { FaPlay } from 'react-icons/fa'

const HeroSection = () => {
  return (
    <div className='flex justify-evenly my-8 '>
        <div className='flex flex-col justify-center items-start w-1/3 gap-5'>
            <p className='text-red-400 font-bold text-xl font-poppins'>BEST DESTINATIONS AROUND THE WORLD</p>
            <h1 className='text-7xl font-extrabold font-volkhov text-[#181E4B]'>Travel, <span className='bg-[url("/src/assets/Underline.svg")] bg-no-repeat bg-bottom bg-[length:100%]'>enjoy </span>and live a new and full life</h1>
            <h3 className='font-poppins text-md font-light w-4/5 text-justify'>Built Wicket longer admire do barton vanity itself do in it. 
                Preferred to sportsmen it engrossed listening. 
                Park gate sell they west hard for the.
            </h3>
            <div className='flex justify-start gap-5 items-center'>
                <button className='px-5 py-3 rounded-xl bg-[#FFA90F] text-white font-poppins'>
                    Find out more
                </button>
                <div className='flex justify-between items-center gap-5'>
                    <button className='w-12 h-12 rounded-full bg-red-500 flex justify-center items-center'>
                        <FaPlay className='text-white'/>
                    </button>
                    <p className='font-light font-poppins'>Play Demo</p>
                </div>
            </div>
        </div>
        <div className='relative'>
            <img src="/src/assets/Traveller 1.svg" alt="" className='ml-10'/>
            <img src="/src/assets/plane.svg" alt="plane" className='absolute left-52 top-5'/>
            <img src="/src/assets/plane.svg" alt="plane" className='absolute -right-10 top-20'/>
        </div>
    </div>
  )
}

export default HeroSection