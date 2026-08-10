import React from 'react'
import { VscGraph } from "react-icons/vsc";
import { RiAccountCircleLine } from "react-icons/ri";
import { RxDashboard } from "react-icons/rx";
import { CgDetailsMore } from "react-icons/cg";



const Side_Nave = ({bit, show}) => {
  return (
    <div 
    className='w-screen lg:w-70 sm:w-70 md:w-70 
    h-15 lg:h-screen md:h-screen sm:h-screen bg-blue-950 p-2 pt-10 
    max-sm:absolute max-sm:bottom-0 max-sm:rounded-2xl max-sm:items-center max-sm:pt-0 max-sm:flex max-sm:justify-evenly '
    >
      
    <div className="
  flex flex-col gap-3
  max-sm:flex-row
  max-sm:fixed max-sm:bottom-0 max-sm:left-0
  max-sm:w-full
  max-sm:h-14
  max-sm:px-2
  max-sm:gap-2
  max-sm:z-50

">
  {/* icon */}
      <i className='w-20 h-11 rounded-2xl text-center mb-5 text-white text-2xl cursor-pointer absolute top-1 left-28 
         hover:bg-white hover:text-black transition-all duration-300
         max-sm:invisible ..." 
'
         onClick={show}
      > // </i>


  <div className="
    w-full h-15 rounded-2xl
    bg-black
    flex justify-center items-center gap-2
    text-white
    hover:bg-gray-300 hover:text-black
    active:scale-90
    cursor-pointer
    max-sm:bg-blue-950
    max-sm:h-full
    max-sm:flex-1
  ">
    <RxDashboard />
    <span>Dashboard</span>
  </div>

  <div className="
    w-full h-15 rounded-2xl
    bg-black
    flex justify-center items-center gap-2
    text-white
    mt-0
    hover:bg-gray-300 hover:text-black
    active:scale-90
    cursor-pointer
     max-sm:bg-blue-950
    max-sm:h-full
    max-sm:flex-1
  ">
    <VscGraph />
    <span>Graph</span>
  </div>

  <div className="
    w-full h-15 rounded-2xl
    bg-black
    flex justify-center items-center gap-2
    text-white
    mt-0
    hover:bg-gray-300 hover:text-black
    active:scale-90
    cursor-pointer
     max-sm:bg-blue-950
    max-sm:h-full
    max-sm:flex-1
  ">
    <RiAccountCircleLine />
    <span>Account</span>
  </div>

</div>

      
    </div>
  )
}

export default Side_Nave
