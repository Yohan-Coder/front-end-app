import React from 'react'
import icon1 from '../assets/icon1.jpg'
import icon2 from '../assets/icon2.jpg'

const FQSection = () => {
  return (
    <section className='py-20 px-6 '>
        <div className='max-w-4xl mx-auto space-y-8'>
            <div className='text-center font-Poppins font-SemiBold font-[600] text-[#4F46E5] text-[27px]'>
              <h2>Frequently asked questions</h2>
            </div>
            <div className='border-7px bg-[#FAF8FF]'>
                <div className='justify-between p-[24px] flex'>
                   <h3 className='text-[22px] font-inter font-semibold text-[#4F46E5]'>
                   Lorem ipsum dolor sit amet consectetur. Leo at sit eu libero?</h3>
                   <img src={icon1} className='h-28px w-14px'/>
                </div>
                    <div className='px-6'>
                    <p className='text-[18px] text-[#6F6C90] font-inter'>Lorem ipsum dolor sit amet consectetur. Faucibus commodo suscipit id ipsum.
                    Elementum<br/>ultrices nulla faucibus odio est sed aliquam.
                    Sapien massa morbi risus sagittis tortor integer.</p>
                </div>
            </div>

            <div className='border-7px bg-[#FAF8FF] text-[22px] justify-between text-[#000000] font-inter 
                font-semibold gap-13px flex p-[24px]'>
                <text>What is Webflow and why is it the best website builder?</text>
                <img src={icon2} className='h-28px w-14px'/>
            </div>

            <div className='border-7px bg-[#FAF8FF] text-[22px] justify-between text-[#000000] font-inter 
                font-semibold gap-13px flex p-[24px]'>
                <text>What is Webflow and why is it the best website builder?</text>
                <img src={icon2} className='h-28px w-14px'/>
            </div>
    </div>
    </section>
  )
}

export default FQSection
