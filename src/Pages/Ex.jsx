// import React from 'react';

// const Ex = () => {
//   return (
//     <div>
//       {/* <div class="relative w-64 h-40 overflow-hidden rounded-xl group">

//        <img src="https://media.istockphoto.com/id/1357945214/photo/humanoid-robot-maid-serving-in-kitchen.webp?a=1&b=1&s=612x612&w=0&k=20&c=EOcdRHRlKDIvyedQZGlVDqbAj4gtzaKo0GtLgI7uacs=" alt="Sample" 
//        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

 
//        <div class="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60 
//               text-white text-lg font-semibold opacity-0 group-hover:opacity-100 
//               transition-opacity duration-500">
//     Your Text Here
//     </div>
// </div> */}
//     </div>
//   );
// }

// export default Ex;
// AnalogClock.jsx
import React, { useEffect, useRef } from 'react';

const Ex = () => {
//   const hourRef = useRef(null);
//   const minuteRef = useRef(null);
//   const secondRef = useRef(null);

//   useEffect(() => {
//     const updateClock = () => {
//       const now = new Date();

//       const seconds = now.getSeconds();
//       const secondsDegrees = (seconds / 60) * 360; // 0-59 → 0-360°
//       if (secondRef.current) {
//         secondRef.current.style.transform = `rotate(${secondsDegrees}deg)`;
//       }

//       const minutes = now.getMinutes();
//       const minutesDegrees = (minutes / 60) * 360 + (seconds / 60) * 6;  
//       if (minuteRef.current) {
//         minuteRef.current.style.transform = `rotate(${minutesDegrees}deg)`;
//       }

//       const hours = now.getHours() % 12;
//       const hoursDegrees = (hours / 12) * 360 + (minutes / 60) * 30;
//       if (hourRef.current) {
//         hourRef.current.style.transform = `rotate(${hoursDegrees}deg)`;
//       }
//     };

//     updateClock();  // set immediately
//     const interval = setInterval(updateClock, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="w-60 h-60 rounded-full bg-white border-4 border-gray-300 relative flex items-center justify-center shadow-lg">
//       {/* Hour hand */}
//       <div
//         ref={hourRef}
//         className="absolute w-3 h-16 bg-gray-800 origin-bottom rounded-xl transition-transform ease-in-out duration-500"
//       />
//       {/* Minute hand */}
//       <div
//         ref={minuteRef}
//         className="absolute w-2 h-20 bg-gray-600 origin-bottom rounded-xl transition-transform ease-in-out duration-500"
//       />
//       {/* Second hand */}
//       <div
//         ref={secondRef}
//         className="absolute w-1 h-24 bg-red-500 origin-bottom rounded-xl transition-transform ease-in-out duration-500"
//       />
//       {/* Center dot */}
//       <div className="absolute w-4 h-4 bg-gray-800 rounded-full" />
//       {/* Hour markers (12,3,6,9) */}
//       <div className="absolute inset-0">
//         {/* top (12) */}
//         <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-gray-800 font-semibold">12</div>
//         {/* right (3) */}
//         <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-800 font-semibold">3</div>
//         {/* bottom (6) */}
//         <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-gray-800 font-semibold">6</div>
//         {/* left (9) */}
//         <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-800 font-semibold">9</div>
//       </div>
//     </div>
//   );
return(
  <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <label htmlFor="time" className="mb-2 text-lg font-medium text-gray-700">
        Select Time
      </label>

      <input
        type="time"
        id="time"
        name="time"
        className="px-4 py-2 w-48 border border-gray-300 rounded-xl 
                   shadow-sm text-gray-700 text-center
                   focus:outline-none focus:ring-2 focus:ring-orange-500
                   transition duration-300 ease-in-out
                   hover:border-orange-500 cursor-pointer"
      />
    </div>
 )};

export default Ex;

