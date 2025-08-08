import React from 'react'
import { FaFacebook } from 'react-icons/fa'
import { FaX, FaXTwitter } from 'react-icons/fa6'
import { FiInstagram } from 'react-icons/fi'

const Footer = () => {
  return (
    <div className='mx-20 p-10 font-poppins space-y-10'>
        <div className='flex justify-between items-start'>
            <div className='w-1/4 flex  flex-col gap-5'>
                <h1 className='text-5xl'>Jadoo.</h1>
                <p className='text-lg text-gray-500 w-3/4'>
                    Book your trip in minute, get full
                    Control for much longer.
                </p>
            </div>
            <div className='w-1/4 flex  flex-col justify-between'>
                <h1 className='text-3xl font-bold mb-5'>Company</h1>
                <p className='text-lg text-gray-500'>
                    About
                </p>
                <p className='text-lg text-gray-500'>
                    Career
                </p>
                <p className='text-lg text-gray-500'>
                    Mobile
                </p>
            </div>
            <div className='w-1/4 flex  flex-col justify-between'>
                <h1 className='text-3xl font-bold mb-5'>Contact</h1>
                <p className='text-lg text-gray-500'>
                    Help/FAQ
                </p>
                <p className='text-lg text-gray-500'>
                    Press
                </p>
                <p className='text-lg text-gray-500'>
                    Affiliates
                </p>
            </div>
            <div className='w-1/4 flex  flex-col justify-between'>
                <h1 className='text-3xl font-bold mb-5'>More</h1>
                <p className='text-lg text-gray-500'>
                    Airline Fees
                </p>
                <p className='text-lg text-gray-500'>
                    Airline
                </p>
                <p className='text-lg text-gray-500'>
                    Low Fare Tips
                </p>
            </div>

            <div className='w-1/4 flex  flex-col justify-between'>
                <div className='flex justify-between items-center w-full'>
                    <FaFacebook size={50} color='blue'/>
                    <FiInstagram size={50} color='linear-gradient(red, yellow)'/>
                    <FaXTwitter size={50}/>
                </div>
                <h1 className='text-3xl font-bold mb-5'>Discover our App</h1>
                <div className='flex justify-between items-center w-full '>
                    <div className='bg-black px-3 py-1 rounded-full flex justify-between items-center'>
                        <img src="/src/assets/google-play 1.svg" alt="Logo" width={30} />
                        <div>
                            <h3 className='text-md text-white'>Get it on</h3>
                            <p className='text-sm text-white'>GOOGLE PLAY</p>
                        </div>
                    </div>
                    <div className='bg-black px-3 py-1 rounded-full flex justify-between items-center'>
                        <img src="/src/assets/apple (2) 1.svg" alt="Logo" width={30}/>
                        <div>
                            <h3 className='text-md text-white'>Available on </h3>
                            <p className='text-sm text-white'>APP STORE</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
        <div className='text-center text-gray-500 font-semibold'>
            All Rights Reserved@jadoo.co
        </div>
    </div>
  )
}

export default Footer