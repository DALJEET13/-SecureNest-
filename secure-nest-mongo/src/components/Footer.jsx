import React from 'react'

const Footer = () => {
    return (
        <div className='bg-black text-white flex flex-col justify-center items-center  w-full'>
            <div className="logo font-bold text-white text-2xl">
                <span className='text-blue-400'> &lt;</span>

                <span>Secure</span><span className='text-blue-400' >Nest/&gt;</span>


            </div>
            <div className='flex justify-center items-center'> Created with <img className='w-7 mx-2' src="icons/heart.png" alt="" /> by Daljeet Singh </div>
        </div>
    )
}

export default Footer