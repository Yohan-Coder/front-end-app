import React from 'react';
import hero from '../assets/Hero Image.jpg';

const Hero = () => {
  return (
    <section>
      <div className='relative'>
        <img src={hero} className='h-700px w-[1440px] min-h-[300px] md:min-h-[400px] lg:min-h-[700px]'/>
          <div className='absolute top-[354px] left-[80px] bg-gradient-to-r from-[#4DCA79] to-[#1cbddd]
           text-white font-inter font-bold tracking-[-0.02em]
            leading-tight lg:p-[24px_40px_32px_40px] lg:w-630px h-306px space-y-5
            lg:mx-20
            lg:top-[354px] lg:left-[80px]'>
            <p className='text-[32px]'>
              We Crush Your <br /> Competitors, Goals, And <br/>Sales Records - Without <br/>The B.S.
            </p>
            <button className='bg-[#F28D35] h-[38px] w-214px text-[14px] font-bold p-[12px_20px_12px_20px]'>
            GET FREE CONSULTATION
            </button>
          </div>
      </div>
    </section>
  );
};

export default Hero;
