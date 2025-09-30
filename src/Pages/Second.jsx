import React from 'react';
import Sec1 from '../assets/Images/sec1.webp';
import Sec2 from '../assets/Images/sec2.webp';
import Sec3 from '../assets/Images/sec3.webp';
import Sec4 from '../assets/Images/sec4.webp';

const Second = () => {
  return (
    <div>
      <div>
        <p className="text-orange-500 font-semibold text-center p-5 mt-5">
          Our Offered Menu
        </p>
      </div>
      <div>
        <p className="font-semibold text-3xl md:text-5xl text-center p-2">
          Some Trendy And Popular
        </p>
        <p className="font-semibold text-3xl md:text-5xl text-center p-5">
          Courses Offered
        </p>
      </div>

      
      <div className="flex justify-center items-center space-x-8 md:space-x-20 mt-8 md:mt-12 text-sm md:text-base">
        <p>Special</p>
        <p>Lunch</p>
        <p>Breakfast</p>
        <p>Dinner</p>
      </div>

      
      <div className="flex flex-col md:flex-row justify-center items-center mt-10">
        <div>
          <img src={Sec1} className="w-auto"/>
        </div>
        <div>
          <img src={Sec2} className="w-auto"/>
        </div>
        <div className="flex flex-col">
          <img src={Sec3} className=" w-auto"/>
          <img src={Sec4} className=" w-full object-cover"/>
        </div>
      </div>
    </div>
  );
};

export default Second;