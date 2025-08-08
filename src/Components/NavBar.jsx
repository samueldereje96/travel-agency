import React from 'react'

const NavBar = () => {
  return (
    <div className='mt-8 flex justify-between items-center font-poppins'>
        <div className='flex justify-center items-center w-1/4'>
            {/* <span className='bg-clip-text bg-orange-500'>o</span> */}
            <h1 className='text-5xl font-bold'>Jadoo</h1>
        </div>
        <div className='w-1/2 mr-10'>
            <ul className='flex justify-between items-center px-5 text-lg'>
                <li><a href="#Destinations">Destinations</a></li>
                <li>Hotels</li>
                <li>Flights</li>
                <li><a href="#Booking">Bookings</a></li>
                <li>Login</li>
                <li>
                    <button className='px-3 py-1 rounded-xl border border-neutral-800'>
                        Sign up
                    </button>
                </li>
                <li>
                    <select name="language" id="lang" className='px-3 py-1 bg-transparent border-none focus:outline-none'>
                        <option value="Englist">EN</option>
                        <option value="Amharic">AM</option>
                    </select>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default NavBar