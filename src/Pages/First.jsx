import React from 'react';
import Icon1 from '../assets/Images/icon1.png'
import Icon2 from '../assets/Images/icon2.png'
import Icon3 from '../assets/Images/icon3.png'
import Icon4 from '../assets/Images/icon4.png'

const First = () => {
  return (
    <div>
     <div className='md:flex  md:space-x-10 sm:-ml-20 p-4 min-w-screen' >
      <div className='md:px-25 space-y-6 mt-5 md:mt-10'>
       <p className='text-orange-500 md:font-semibold mt-30'>Discover Your Test</p> 
       <p className='font-semibold md:text-6xl text-4xl mt-10'>We Provide Good Food</p>
       <p className='font-semibold md:text-6xl text-4xl '>For Your Family</p>
       <div className='md:mt-15 mt-10 '>
       <p>Lorem, ipsum dolor sit amet </p>
       <p>Odio delectus ipsam fugiat beatae sit natus quidem</p> 
       <p>commodi earum, eius at officia quasi.</p>
       </div>
       <div className='lg:grid lg:grid-cols-2 grid grid-cols-1'>
        <div className='flex p-4'>
        <img src={Icon1} className='w-15'></img>
        <div className='px-7'>
        <p>Ut enim ad minim veniam,</p> 
        <p>quis nostrud exer.</p>
        </div>
      </div>
        <div className='flex p-4'>
        <img src={Icon2} className='w-15'></img>
        <div className='px-7'>
        <p>Ut enim ad minim veniam,</p> 
        <p>quis nostrud exer.</p>
        </div>
      </div>
        <div className='flex p-4'>
        <img src={Icon3} className='w-15'></img>
        <div className='px-7'>
        <p>Ut enim ad minim veniam,</p> 
        <p>quis nostrud exer.</p>
        </div>
      </div>
        <div className='flex p-4'>
        <img src={Icon4} className='w-15'></img>
        <div className='px-7'>
        <p>Ut enim ad minim veniam,</p> 
        <p>quis nostrud exer.</p>
        </div> 
      </div>
       </div>
      </div>
     
      <div className=''>
        <img src='https://media.istockphoto.com/id/171150096/photo/chef-completing-pasta.jpg?s=612x612&w=0&k=20&c=LPjkUmy5hkvDRSyXMJ2RK6iu5GpcQFXYABDYYHQTwJY=' className='w-full max-w-2xl object-cover shadow-lg md:ml-6 md:mt-25'></img>
      </div>
      </div>
    </div>
  );
}

export default First;
