import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-black text-white '>
            <div className="mycontainer flex justify-between items-center px-4 py-7 h-20">

                <div className="logo font-bold text-white text-2xl">
                    <span className='text-blue-300'> &lt;</span>
                   
                    <span>Secure</span><span className='text-blue-300'>Nest/&gt;</span>
                  
                    
                    </div>
                {/* <ul>
                    <li className='flex gap-4 '>
                        <a className='hover:font-bold' href='/'>Home</a>
                        <a className='hover:font-bold' href='#'>About</a>
                        <a className='hover:font-bold' href='#'>Contact</a>
                    </li>
                </ul> */}
                <img className=' w-11 p-1' src="favicon.png" alt="github logo" />
            </div>
        </nav>
    )
}

export default Navbar