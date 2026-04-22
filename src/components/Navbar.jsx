import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-purple-500'>
            <div className='flex justify-around md:justify-between items-center md:px-40 h-13 '>
                <div className="font-bold text-2xl">
                    <div className='flex justify-center items-center'>
                    <span><img width={40} src="icons/logo.png" alt="" /></span>
                    <span className='text-white'>Lock</span>
                    <span className='text-black'>ify</span>
                    </div>
                </div>
                {/* <ul>
                    <li className='flex gap-4 text-lg'>
                        <a className='hover:font-bold' href="/">Home</a>
                        <a className='hover:font-bold' href="#">About</a>
                        <a className='hover:font-bold' href="#">Contact</a>
                    </li>
                </ul> */}
                <button className='flex justify-center items-center gap-2 cursor-pointer bg-purple-800 p-2 rounded-full hover:bg-purple-600'>
                    <img className='w-8 invert' src="/icons/github.svg" alt="github" />
                    <span className='text-white font-bold'>GitHub</span>
                </button>
            </div>
        </nav>
    )
}

export default Navbar
