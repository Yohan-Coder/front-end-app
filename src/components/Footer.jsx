import React from 'react'
import logo from '../assets/Logo.png'
import line from '../assets/line.jpg'

const Footer = () => {
  return (
    <footer className='gap-40px top-2319px'>

        <section className='bg-[#4F46E5] h-266px w-[1440px_1200px]'>

            <div className='justify-between items-center flex gap-[20px] pt-[40px] pr-[80px] pb-[20px] pl-[80px]'>
              <div>
                  <img src={logo}/>
                  <br/>
                  <p className='text-[#FFFFFF] font-lato text-[16px] font-light leading-relaxed'>
                  Your goal is our target. Not anything in between.<br/>We use online marketing 
                  platforms and tools to achieve<br/>single objective
                  - your business results.</p>
              </div>

              <div className='text-[#FFFFFF]'>
                <text className='font-inter font-semibold text-[21px]'>Our Technologies</text>
                <section className='text-[14px] font-inter font-medium leading-loose'>
                <ul>ReactJS</ul>
                <ul>Gatsby</ul>
                <ul>NextJS</ul>
                <ul>NODEJS</ul>
                </section>
              </div>

              <div className='vertical text-[#FFFFFF] gap-[12px]'>
                <text className='font-inter font-semibold text-[21px]'>Our Services</text>
                <div className='text-[14px] font-inter font-medium leading-loose'>
                <ul>Social Media Marketing</ul>
                <ul>Web & Mobile App<br/>Development</ul>
                <ul>Data & Analytics</ul>
                </div>
              </div>
              </div>

              <div>
                <img src={line} className='border-1px mx-auto'/>
                <div className='text-[14px] text-[#FFFFFF] text-center mx-auto'>
                <br/>
                <p>Privacy Policy<span className='mx-2'>|</span> Terms & Conditions</p>
                </div>
              </div>
        </section>
    </footer>
  )
}

export default Footer
