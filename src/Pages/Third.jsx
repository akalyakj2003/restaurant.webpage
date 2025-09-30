import React from 'react';


const Third = () => {
  return (
    <div>
        <div className='md:flex md:p-10'> 
      <div>
        <img src='https://preview.colorlib.com/theme/allfood/assets/img/gallery/about2.png' className='md:ml-10 md:relative md:scale-120 md:transform md:mt-35 '></img>
      </div>
      <div className='md:ml-40 p-4'>
        <div>
        <p className='text-orange-500 font-semibold '>About Our Restaurant</p>
        </div>
        <div className='space-y-7'>
        <p className='md:text-6xl text-3xl font-semibold  md:font-semibold mt-5 '>We Provide Good Food</p>
        <p  className='md:text-6xl text-3xl font-semibold md:font-semibold'>For Your Family!</p>
        </div>
        <div className='mt-10 p-2'>
        <p>Ut enim acgsd minim veniam, quxcis nostrud exercitation</p>
        <p>ullamco laboris nisi ufsit aliquip ex ea commodo consequat is</p>
        <p>aute irure m, quis nostrud exer</p>
        </div>
        <div className='mt-8 p-2'>
        <p>There are many variations of passages of Lorem Ipsum available,</p>
        <p>but the majority have suffered alteration in some form, by</p>
        <p>injected our, or randomised words which don't look even slightly</p>
        <p>believab If you are going to use a passage.</p>
        </div>
        <div class="relative border border-orange-500 p-5 ml-2 mt-10 w-40 h-16 text-center rounded-lg overflow-hidden group">
  
        <span class="absolute inset-0 bg-orange-500 translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></span>
  
 
        <button class="relative z-10 text-gray-700 group-hover:text-white transition-colors duration-500">
        Learn More
      </button>   
      </div>
    </div>
    </div>
    </div>
  );
}

export default Third;
