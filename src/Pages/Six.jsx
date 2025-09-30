import React from 'react';

const Six = () => {
  return (
    <div className="relative w-full">
     
      <div>
        <img
          src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/section_bg03.png.webp"
        
          className="w-screen h-[450px] md:h-[500px] object-cover"
        />
      </div>

     
      <div className="absolute inset-0 mt-12 md:mt-15 flex flex-col px-4 sm:ml-50 md:ml-140">
        <p className="text-orange-500 font-semibold text-lg md:text-xl">
          About Our Restaurant
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mt-4">
          We Provide Good Food
        </h2>
        <h2 className="text-3xl md:text-5xl font-bold mt-2">
          For Your Family!
        </h2>

        <div className="space-y-2 text-sm md:text-base mt-6 text-gray-700">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
          <p>Optio quidem temporibus accusantium eligendi, nulla odio quasi</p>
          <p>sit cupiditate corrupti autem praesentium.</p>
        </div>

        
        <div className="mt-8 w-full max-w-md">
          <input
            type="text"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg border border-gray-300 "
          />
        </div>
      </div>
    </div>
  );
};

export default Six;
