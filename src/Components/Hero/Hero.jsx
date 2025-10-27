import React from 'react'
import { FaPlay } from "react-icons/fa";
import HeroImg from "../../assets/Dumble.png"
import {motion} from "framer-motion"
import { SlidLeft } from '../../utlity/Animation';

function Hero() {
  return (
    <>
      <div>
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[650px ] relative">
            {/* Brand Info  */}
            <div className='flex flex-col justify-center py-14 md:py-0 font-playfair'>
                <div className='text-center md:text-left space-y-6'>
                    <motion.h1 
                    // variants={SlidLeft(0.6)}
                    // initial ="hidden"
                    // animate="visible"
                    className='text-5xl lg:text-6xl font-bold leading-relaxed xl:leading-normal'>Gym Gives You the perfect <span className='text-[#f59e0b]'>Health</span></motion.h1>
                <p className='text-gray-600 xl:max-w-[500px]'>It's a strong established fact that a reader
                    will be by readable 
                    content of a page when are the best product.
                </p>
                {/* button section */}
                <div className='flex justify-center gap-8 md:justify-start !mt-4'>
                    <button className='primary-btn flex items-center gap-2 mt-4'>Order Now</button>
                    <button className='flex justify-cener items-center gap-2'> <FaPlay/> Watch Now</button>
                </div>
                </div>
            </div>
            {/* Hero Images  */}
            <div className='flex justify-center items-center '>
                <img src={HeroImg} className='w-[350px] md:w-[550px] xl:-w-[700px] drop-shadow' /></div>
        </div>
      </div>
    </>
  )
}

export default Hero
