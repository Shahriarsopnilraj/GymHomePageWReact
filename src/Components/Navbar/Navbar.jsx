import React from 'react'
import { NavbarMenu } from '../../mokdata/Data'
import { CiSearch } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { MdMenu } from "react-icons/md";
import { FaDumbbell } from "react-icons/fa";

import ResponsiveMenu from './ResponsiveMenu';
const Navbar = () => {
    const [open,setOpen] = React.useState(false);
  return (
    <>
    <nav className=''>
      <div className="container mx-auto flex justify-between items-center py-6">
        {/* Logo Section */}
        <div className='flex text-2xl items-center gap-2 font-bold py-8 uppercase'>
            <FaDumbbell/>
            <p>Coders</p>
            <p className='text-(--primary-color)'>Gym</p>
        </div>
        {/* Menu Section */}
        <div className="hidden md:block">
            <ul className='flex items-center gap-6 text-gray-600'>
                {NavbarMenu.map((item)=>{
                    return(
                        <li key={item.id}>
                            <a href={item.link} className="inline-block py-1 px-3 hover:text-[#FFA500] font-semibold">{item.title}</a>
                        </li>
                    )
                })}
            </ul>
        </div>
        {/* Icon Section */}
        <div className='flex item-center gap-4'>
            <button className='text-2xl hover:bg-[#ffa500] hover:text-white rounded-full p-2 duration-200'>
                <CiSearch />
            </button>
            <button className='text-2xl hover:bg-[#ffa500] hover:text-white rounded-full p-2 duration-200'>
                <CiShoppingCart />
            </button>
            <button className='hover:bg-[#FFA500] text-[#FFA500] font-semibold hover:text-white rounded-md border-2 py-1 px-2 border-[#FFA500] duration-200 hidden md:block'>Login</button>
        </div>
        {/* Mobile Hamburger Menu Section */}
        <div className='md:hidden' onClick={()=> setOpen(!open)}>
            <MdMenu className='text-3xl'/>
        </div>
        {/* Mobile sidebar Section */}
        <ResponsiveMenu open={open}></ResponsiveMenu>
      </div>
    </nav>
    </>
    
  )
}

export default Navbar
