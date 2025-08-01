import React, {useState} from 'react'
import logo from '../assets/Logo.png'
import { AiOutlineMenu } from "react-icons/ai"
import { RxCross2 } from "react-icons/rx"

function Navbar () {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="bg-[#4F46E5] h-101.62px w-1440px]">
      
      <div className='justify-between items-center flex 
      px-23 pt-[26px] pb-[26px] pr-[80px] pl-[80px]'>
          <img src={logo} className='h-49.62px w-[226px]'/>
        
        <div className='text-white text-[14px] gap-28 font-medium font-inter flex'>
          <a href='#services' className='hidden sm:block'>SERVICES</a>
          <a href='#aboutus' className='hidden sm:block'>ABOUT US</a>
          <a href='#contactus' className='hidden sm:block'>CONTACT US</a>
          <a href='#careers' className='hidden sm:block'>CAREERS</a>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className='text-[#ffffff] h-4px w-31px text-5xl
         justify-between sm:hidden'><AiOutlineMenu /></button>
        </div>

        {isOpen && (
        <div className="absolute top-0 w-[375px] h-812px bg-white z-50 px-6 py-10 text-black font-inter 
        font-medium sm:hidden">
          <div className='space-y-5 block text-[14px]'>
            <a href="#home" onClick={() => setIsOpen(false)} className='flex justify-between'>HOME<RxCross2 className='text-2xl text-bold'/></a>
            <a href="#services" className='block'>SERVICES</a>
            <a href="#aboutus" className='block'>ABOUT US</a>
            <a href="#contactus" className='block'>CONTACT US</a>
            <a href="#careers" className='block'>CAREERS</a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
