import React from 'react'
import { FaDumbbell } from "react-icons/fa";
import { GiGymBag, GiLotus } from "react-icons/gi";
import {GrYoga} from "react-icons/gr"
import{delay} from "framer-motion"
import { div } from 'framer-motion/client';
import {motion} from "framer-motion"
const EquipmentData = [
    
    {
        id: 1,
        title:"Yoga Equipments",
        desc:"It's icon a long established fact that a reader readable.Its a long established fact that a reader readable",
        icon:<GrYoga/>,
        delay:0.3 ,

    },
    {
        id: 2,
        title:"Muscles Equipments",
        desc:"It's icon a long established fact that a reader readable.Its a long established fact that a reader readable",
        icon:<FaDumbbell/>,
        delay:0.3 ,

    },
    {
        id: 3,
        title:"Fitness Equipments",
        desc:"It's icon a long established fact that a reader readable.Its a long established fact that a reader readable",
        icon:<GiGymBag/>,
        delay:0.3 ,

    },
]

const Equipments=()=> {
  return (
    <div>
      <div className="container py-24 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className='space-y-4 p-6'>
                <h1 className='text-3xl md:text-4xl font-bold'>What we Offer for you</h1>
                <p className='text-gray-500'>It's icon a long established fact that a reader readable</p>
            </div>
            {
                EquipmentData.map((item) =>{
                    return(
                        <div className='space-y-4 p-6 bg-[#fbfbfb] hover:bg-white rounded-xl hover:shadow-black'>
                            <div className='text-3xl'>{item.icon}</div>
                            <div className='text-2xl font-semibold'>{item.title}</div>
                            <div className='text-gray-500'>{item.desc}</div>
                        </div>
                    )
                })
            }
        </div>
      </div>
    </div>
  )
}

export default Equipments
