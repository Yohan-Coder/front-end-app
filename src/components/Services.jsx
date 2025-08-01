import React from 'react'
import img1 from '../assets/image 2.jpg'
import img2 from '../assets/image 1.jpg'

const Services = () => {
  return (
    <section className='px-10 py-16 max-w-5xl mx-auto md:space-y-28'>
      <div>
    {/*service1*/}
          <div className='flex flex-col md:flex-row items-center gap-12 md:gap-12'>
            <div>
              <img src={img1} className='h-414px w-414px max-w-[414px] md:h-[414px] md:w-[414px]'/>
            </div>
            <div className='tracking-[0.4px] md:w-auto'>
              <h2 className='text-[#4F46E5] font-poppins font-semibold text-[27px] tracking-[0.4px]'>Web & Mobile App Development</h2>
              <p className='font-inter font-normal text-[16px] mt-2 md:mt-3'>Your web and mobile Apps are pieces of the puzzle to grow
              your<br/>business. We use frameworks which tailor content and engagement<br/>methods to respond to different intents shown by your
              potential<br/>customers who interact with your business online.</p>
              <br/>
                <div className='w-[129px] h-[38px]  bg-[#F28D35] text-[#FFFFFF] text-[14px] tracking-[0.02em]'>
                  <button className='p-[12px_20px_12px_20px]'>Learn More</button>
                </div>
            </div>
          </div>
      </div>

    {/*service2*/}
      <div className='flex flex-col md:flex-row items-center gap-20 md:gap-20'>
        <div>
          <h2 className=' top-1351 left-188 text-[#4F46E5] font-poppins font-semibold text-[27px] tracking-[0.4px]'>
          Digital Strategy Consulting</h2>
          <p className='text-[16px] mt-2'>Your digital strategy should complement the overall marketing strategy<br/>of the 
          company. In online marketing, each component will never work in<br/>isolation and 
          every business needs a different mix. We provide a clear<br/> concept and strategic 
          overview to find the most efficient model for<br/>your business.</p>
          <div className='w-[129px] h-[38px]  bg-[#F28D35] text-[#FFFFFF] text-[14px] tracking-[0.02em] mt-7'>
                  <button className='p-[12px_20px_12px_20px] '>Learn More</button>
          </div>
        </div>
        <div>
          <img src={img2} className='h-416px w-414px md:h-[416px] md:w-[414px]'/>
        </div>
      </div>
    </section>
  )
}

export default Services
