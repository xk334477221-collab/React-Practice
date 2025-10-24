import React from 'react'

const Navbar = () => {
    return (
        <nav>
            <ul className="flex justify-between bg-zinc-900 text-white py-2">
                <div className="logo">
                    <span className="font-bold text-xl mx-8">Tasx</span>
                </div>
                <ul className="flex gap-8 mx-9">
                    <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
                    <li className='cursor-pointer hover:font-bold transition-all'>Your Tasks</li>
                </ul>
            </ul>
        </nav>
    )
}

export default Navbar
