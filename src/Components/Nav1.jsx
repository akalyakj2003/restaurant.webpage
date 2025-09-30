import React, { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const Nav1 = () => {
    const [menuopen,setMenuopen]=useState(false)

  return (
    <div>
      <div className='flex gap-10 p-3 shadow-lg shadow-gray-300 z-50 w-full bg-white fixed items-center justify-between '>
        <div>
            <img src='https://preview.colorlib.com/theme/allfood/assets/img/logo/logo.png.webp'></img>
        </div>
        <div className='hidden md:flex space-x-12 '>
          <p className="hover:text-orange-500">Home</p>
          <p className="hover:text-orange-500">About</p>
          <p className="hover:text-orange-500">Menu</p>
          <p className="hover:text-orange-500">Blog</p>
          <p className="hover:text-orange-500">Contact</p>
        </div>
         <div className="hidden md:block relative border border-orange-500 px-7 py-4 rounded-lg overflow-hidden group">
          <span className="absolute inset-0 bg-orange-500 translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></span>
          <button className="relative z-10 text-gray-700 group-hover:text-white transition-colors duration-500">
            Order Online
          </button>
        </div>
        <div className='md:hidden '>
            <button onClick={()=>setMenuopen(!menuopen)} className='text-2xl'>
            {menuopen ? <FiX /> : <FiMenu />}
            </button>
        </div>
        </div>
         {menuopen &&(
        <div className='md:hidden bg-white shadow-lg border-t border-gray-200 p-4 space-y-4'> 
            <p className='mt-21'>Home</p>
            <p>About</p>
            <p>Menu</p>
            <p>Blog</p>
            <p>Contact</p>  
        </div>
    )}
    </div>
  );
}

export default Nav1;
