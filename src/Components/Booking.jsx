import React from 'react'
import { FaBuilding, FaCar, FaHeart, FaLeaf, FaSwimmer } from 'react-icons/fa'
import { FaLocationArrow, FaLocationDot, FaLocationPin, FaMagnifyingGlassLocation, FaMap,  } from 'react-icons/fa6'

const Booking = () => {
  return (
    <div id = "Booking" className='flex justify-center items-center m-10 p-10 font-poppins'>
        <div className='w-1/2 space-y-5'>
            <p className='font-poppins text-xl  text-gray-500 font-bold'>EASY AND FAST</p>
            <h1 className='font-volkhov text-5xl text-[#181E4B] font-extrabold w-3/4'>Book Your Next Trip In 3 Easy Steps</h1>
            <div className='mt-5 flex flex-col gap-5 items-center'>
                <div className='flex gap-5 items-start'>
                    <div className='w-16 h-16 rounded-xl text-2xl border bg-[#FFA90F] flex justify-center items-center'>
                        <FaLocationDot />
                    </div>
                    <div>
                        <h3  className='text-2xl font-bold text-gray-400'>
                            Choose Destination
                        </h3>
                        <p className='text-xl w-3/4'>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt, perferendis.
                        </p>
                    </div>
                </div>
                <div className='flex gap-5 items-start'>
                    <div className='w-16 h-16 rounded-xl text-2xl border bg-[#F24E1E] flex justify-center items-center text-white'>
                        <FaSwimmer />
                    </div>
                    <div>
                        <h3  className='text-2xl font-bold text-gray-400'>
                            Make Payement
                        </h3>
                        <p className='text-xl w-3/4'>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt, perferendis.
                        </p>
                    </div>
                </div>
                <div className='flex gap-5 items-start'>
                    <div className='w-16 h-16 rounded-xl text-2xl border bg-[#365E7D] flex justify-center items-center text-white'>
                        <FaCar />
                    </div>
                    <div>
                        <h3  className='text-2xl font-bold text-gray-400'>
                            Reach Airport on Selected Date
                        </h3>
                        <p className='text-xl w-3/4'>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt, perferendis.
                        </p>
                    </div>
                </div>
            </div>
        </div>
        <div className='relative w-1/2 flex justify-center items-center'>
            <div className='border 3xl p-5 rounded-3xl w-2/3 space-y-5' style={{"boxShadow": "50px -50px 100px #59B1E6"}}>
                <img src="src/assets/Greece.svg" alt="" className='w-full'/>
                <h3 className='text-2xl font-semibold ml-3'>Trip to Greece</h3>
                <p className='text-xl ml-3 font-light'>14-29 June | By Robbin Joseph</p>
                <div className='flex justify-between items-center w-1/3 ml-3 text-2xl'>
                    <div className='p-3 rounded-full border bg-gray-100'>
                         <FaLeaf className='text-gray-500'/>
                    </div>
                    <div className='p-3 rounded-full border bg-gray-100'>
                         <FaMap className='text-gray-500'/>
                    </div>
                    <div className='p-3 rounded-full border bg-gray-100'>
                         <FaLocationArrow className='text-gray-500'/>
                    </div>
                
                </div>
                <div className='flex justify-between items-center mx-3'>
                    <div className='flex items-center gap-5'>
                        <FaBuilding  className='text-2xl text-gray-400'/>
                        <p className='text-lg text-gray-600'>24 People going</p>
                    </div>
                    <FaHeart className='text-2xl text-gray-400'/>
                </div>

                <div className='absolute top-[60%] right-[10%] flex gap-5 items-start border rounded-3xl p-5 w-[350px] bg-white'>
                    <div>
                        <img src="/src/assets/image 32.svg" alt="rome" className='w-12 h-12 rounded-full' />
                    </div>
                    <div className='flex-1'>
                        <p className='text-lg font-light'>Ongoing</p>
                        <h3 className='text-xl font-semibold'>Trip to Rome</h3>
                        <p><span className='text-purple-500'>40%</span> Complete</p>
                        <div className='w-full rounded-3xl border'>
                            <div className='w-[40%] bg-purple-500  p-1 rounded-3xl'>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Booking