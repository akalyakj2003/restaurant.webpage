import React from 'react';
import Icon1 from '../assets/Images/icon1.png'
import Icon2 from '../assets/Images/icon2.png'
import Icon3 from '../assets/Images/icon3.png'

const Five = () => {
  return (
    <div>
    <div>
      <div className='md:mt-30 mt-20 text-center font-semibold text-orange-600'>
        <p>Servicees We Offer</p>
      </div>
      <div>
        <p className='font-semibold md:text-5xl text-3xl text-center mt-5'>Our Best Services</p>
      </div>
      </div>
      <div className='md:grid md:grid-cols-3 md:mt-20 mt-20 space-y-20  p-5 md:space-x-10'>
      <div className='text-center border-white md:h-85 h-90 md:w-full w-full shadow-2xl shadow-gray-300'>
       <img src={Icon1} className='w-15 mx-auto '></img>
       <p className='p-5 text-2xl font-semibold'>Best Chef</p>
       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit</p> 
       <p> Maxime nulla exercitationem at dignissimos ut</p> 
        <p>minus voluptate ea animi! Odit, quasi ipsum.</p>
      </div>
       <div className='text-center border-white md:h-85 h-90 md:w-full w-full shadow-2xl shadow-gray-300'>
       <img src={Icon2} className='w-15 mx-auto'></img>
       <p className='p-5 text-2xl font-semibold'>Quality Cook</p>
       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit</p> 
       <p> Maxime nulla exercitationem at dignissimos ut</p> 
        <p>minus voluptate ea animi! Odit, quasi ipsum.</p>
      </div>
       <div className='text-center border-white md:h-85 h-90 md:w-full w-full shadow-2xl shadow-gray-300'>
       <img src={Icon3} className='w-15 mx-auto'></img>
       <p className='p-5 text-2xl font-semibold'>Perfect Cook</p>
       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit</p> 
       <p> Maxime nulla exercitationem at dignissimos ut</p> 
       <p>minus voluptate ea animi! Odit, quasi ipsum.</p>
      </div>
      </div>
    </div>
  );
}

export default Five;
