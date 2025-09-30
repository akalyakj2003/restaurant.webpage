import React from 'react';

const Four = () => {
  return (
    <div className="relative w-full">
      
      <div>
        <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/section_bg04.png.webp"  className="w-full h-[300px] md:h-[450px] object-cover"/>
      </div>

     
      <div className="absolute top-10 w-full text-center font-semibold">
        <p className="text-orange-500 text-lg md:text-xl">
          About Our Restaurant
        </p>
        <h2 className="font-bold text-3xl md:text-6xl mt-3">Book A Table</h2>
      </div>

     
      <div className="absolute inset-x-0 mx-auto max-w-3xl -mt-35 md:-mt-60 bg-orange-200 border border-orange-300 rounded-2xl shadow-lg p-6 md:p-10">
       
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <select className="w-full md:w-auto p-3 rounded-md  ">
            <option value="">Person</option>
            <option value="person1">Person 1</option>
            <option value="person2">Person 2</option>
            <option value="person3">Person 3</option>
            <option value="person4">Person 4</option>
          </select>
          <input type="date" className="w-full md:w-auto p-3 rounded-md " />
          <input type="time" className="w-full md:w-auto p-3 rounded-md "/>
        </div>

     
        <div className="flex justify-center mt-6">
          <button className="relative border border-orange-500 bg-orange-500 px-6 py-3 w-full md:w-40 text-white rounded-lg overflow-hidden group">
            <span className="absolute inset-0 bg-orange-600 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out"></span>
            <span className="relative z-10">Book Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Four;