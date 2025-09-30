// import React, { useState } from 'react';
// import { FiMenu, FiX } from 'react-icons/fi';

// const Nav = () => {
//   const [menuopen, setMenuopen] = useState(false);

//   return (
//     <nav>
//       <div className="flex gap-10 p-3 shadow-lg shadow-gray-300 fixed z-50 w-full bg-white items-center justify-between">
        
       
//         <div>
//           <img 
//             src="https://preview.colorlib.com/theme/allfood/assets/img/logo/logo.png.webp" 
//             alt="Logo"
//           />
//         </div>
        
       
//         <div className="hidden md:flex space-x-12">
//           <p className="hover:text-orange-500">Home</p>
//           <p className="hover:text-orange-500">About</p>
//           <p className="hover:text-orange-500">Menu</p>
//           <p className="hover:text-orange-500">Blog</p>
//           <p className="hover:text-orange-500">Contact</p>
//         </div>
        
        
//         <div className="hidden md:block relative border border-orange-500 px-6 py-2 rounded-lg overflow-hidden group">
//           <span className="absolute inset-0 bg-orange-500 translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></span>
//           <button className="relative z-10 text-gray-700 group-hover:text-white transition-colors duration-500">
//             Order Online
//           </button>
//         </div>

        
//         <div className="md:hidden">
//           <button onClick={() => setMenuopen(!menuopen)} className="text-2xl">
//             {menuopen ? <FiX /> : <FiMenu />}
//           </button>
//         </div>
//       </div>

     
//       {menuopen && (
//         <div className="md:hidden bg-white shadow-lg border-t border-gray-200 p-4 space-y-4">
//           <p className="hover:text-orange-500">Home</p>
//           <p className="hover:text-orange-500">About</p>
//           <p className="hover:text-orange-500">Menu</p>
//           <p className="hover:text-orange-500">Blog</p>
//           <p className="hover:text-orange-500">Contact</p>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Nav;
// import React from 'react'
// import Icon1 from '../assets/Images/icon1.png'
// import Icon2 from '../assets/Images/icon2.png'
// import Icon3 from '../assets/Images/icon3.png'
// import Icon4 from '../assets/Images/icon4.png'

// export default function First() {
//   const features = [
//     { id: 1, icon: Icon1, title: 'Fresh Ingredients', desc: 'Ut enim ad minim veniam, quis nostrud.' },
//     { id: 2, icon: Icon2, title: 'Family Recipes', desc: 'Tradition passed down — simple & tasty.' },
//     { id: 3, icon: Icon3, title: 'Fast Delivery', desc: 'Hot and fresh to your doorstep.' },
//     { id: 4, icon: Icon4, title: 'Quality Service', desc: 'Friendly staff and great experience.' }
//   ]

//   return (
//     <section className="bg-white">
//       <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-20">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

//           {/* Left column: content */}
//           <div className="space-y-6 md:space-y-10">
//             <p className="text-orange-500 font-semibold">Discover Your Taste</p>

//             <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
//               We Provide Good Food
//               <br />
//               <span className="text-gray-900">For Your Family</span>
//             </h1>

//             <div className="text-gray-600 space-y-1 md:space-y-2 max-w-xl">
//               <p>Carefully prepared meals with fresh ingredients and love.</p>
//               <p>Odio delectus ipsam fugiat beatae sit natus quidem commodi earum.</p>
//             </div>

//             <div className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
//               {features.map((f) => (
//                 <div key={f.id} className="flex items-start gap-4 p-3 sm:p-4 rounded-lg hover:shadow-sm transition-shadow">
//                   <img src={f.icon} alt={`${f.title} icon`} className="w-12 h-12 object-contain flex-shrink-0" loading="lazy" />
//                   <div>
//                     <p className="font-semibold text-sm sm:text-base">{f.title}</p>
//                     <p className="text-xs sm:text-sm text-gray-600">{f.desc}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="flex items-center gap-4 mt-4">
//               <button className="inline-block bg-orange-500 text-white font-semibold py-2 px-5 rounded-lg shadow hover:bg-orange-600 transition">
//                 Order Now
//               </button>
//               <a href="#menu" className="text-sm text-gray-700 hover:underline">See full menu</a>
//             </div>

//           </div>

//           {/* Right column: image */}
//           <div className="w-full flex justify-center lg:justify-end">
//             <img
//               src="https://media.istockphoto.com/id/171150096/photo/chef-completing-pasta.jpg?s=612x612&w=0&k=20&c=LPjkUmy5hkvDRSyXMJ2RK6iu5GpcQFXYABDYYHQTwJY="
//               alt="Chef preparing pasta"
//               className="w-full max-w-2xl object-cover shadow-lg md:ml-6"
//               loading="lazy"
//             />
//           </div>

//         </div>
//       </div>
//     </section>
//   )
// }
// import React from 'react';
// import Sec1 from '../assets/Images/sec1.webp';
// import Sec2 from '../assets/Images/sec2.webp';
// import Sec3 from '../assets/Images/sec3.webp';
// import Sec4 from '../assets/Images/sec4.webp';

// const Second = () => {
//   return (
//     <div className="w-full px-4 md:px-16 py-12">
//       {/* Section Heading */}
//       <div className="text-center">
//         <p className="text-orange-500 font-semibold">Our Offered Menu</p>
//         <h2 className="font-bold text-3xl md:text-5xl mt-4">
//           Some Trendy And Popular
//         </h2>
//         <h2 className="font-bold text-3xl md:text-5xl mt-2">
//           Courses Offered
//         </h2>
//       </div>

//       {/* Tabs */}
//       <div className="flex flex-wrap justify-center items-center gap-6 mt-10 text-lg font-medium text-gray-700">
//         <button className="hover:text-orange-500 transition">Special</button>
//         <button className="hover:text-orange-500 transition">Lunch</button>
//         <button className="hover:text-orange-500 transition">Breakfast</button>
//         <button className="hover:text-orange-500 transition">Dinner</button>
//       </div>

//       {/* Image Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
//         <div className="flex justify-center">
//           <img
//             src={Sec1}
//             alt="Menu 1"
//             className="rounded-2xl shadow-lg w-full max-w-sm object-cover"
//           />
//         </div>
//         <div className="flex justify-center">
//           <img
//             src={Sec2}
//             alt="Menu 2"
//             className="rounded-2xl shadow-lg w-full max-w-sm object-cover"
//           />
//         </div>
//         <div className="flex justify-center">
//           <img
//             src={Sec3}
//             alt="Menu 3"
//             className="rounded-2xl shadow-lg w-full max-w-sm object-cover"
//           />
//         </div>
//         <div className="flex justify-center">
//           <img
//             src={Sec4}
//             alt="Menu 4"
//             className="rounded-2xl shadow-lg w-full max-w-sm object-cover"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Second;
// import React from 'react';
// import Sec1 from '../assets/Images/sec1.webp';
// import Sec2 from '../assets/Images/sec2.webp';
// import Sec3 from '../assets/Images/sec3.webp';
// import Sec4 from '../assets/Images/sec4.webp';

// const Second = () => {
//   return (
//     <div>
//       <div>
//         <p className="text-orange-500 font-semibold text-center p-5 mt-5">
//           Our Offered Menu
//         </p>
//       </div>
//       <div>
//         <p className="font-semibold text-3xl md:text-5xl text-center p-2">
//           Some Trendy And Popular
//         </p>
//         <p className="font-semibold text-3xl md:text-5xl text-center p-5">
//           Courses Offered
//         </p>
//       </div>

//       {/* Tabs */}
//       <div className="flex justify-center items-center space-x-8 md:space-x-20 mt-8 md:mt-12 text-sm md:text-base">
//         <p>Special</p>
//         <p>Lunch</p>
//         <p>Breakfast</p>
//         <p>Dinner</p>
//       </div>

//       {/* Images */}
//       <div className="flex flex-col md:flex-row justify-center items-center mt-10">
//         <div>
//           <img
//             src={Sec1}
//             className="w-auto"
//             alt="sec1"
//           />
//         </div>
//         <div>
//           <img
//             src={Sec2}
//             className="w-auto"
//             alt="sec2"
//           />
//         </div>
//         <div className="flex flex-col">
//           <img
//             src={Sec3}
//             className=" w-auto"
//             alt="sec3"
//           />
//           <img
//             src={Sec4}
//             className=" w-full object-cover"
//             alt="sec4"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Second;
// import React from 'react';

// const Four = () => {
//   return (
//     <div className="relative w-full">
      
//       <div>
//         <img
//           src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/section_bg04.png.webp"
//           alt="background"
//           className="w-full h-[300px] md:h-[450px] object-cover"
//         />
//       </div>

     
//       <div className="absolute top-10 w-full text-center font-semibold">
//         <p className="text-orange-500 text-lg md:text-xl">
//           About Our Restaurant
//         </p>
//         <h2 className="font-bold text-3xl md:text-6xl mt-3">Book A Table</h2>
//       </div>

     
//       <div className="absolute inset-x-0 mx-auto max-w-3xl -mt-35 md:-mt-60 bg-orange-200 border border-orange-300 rounded-2xl shadow-lg p-6 md:p-10">
       
//         <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//           <select className="w-full md:w-auto p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-orange-400">
//             <option value="">Person</option>
//             <option value="person1">Person 1</option>
//             <option value="person2">Person 2</option>
//             <option value="person3">Person 3</option>
//             <option value="person4">Person 4</option>
//           </select>
//           <input
//             type="date"
//             className="w-full md:w-auto p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-orange-400"
//           />
//           <input
//             type="time"
//             className="w-full md:w-auto p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-orange-400"
//           />
//         </div>

     
//         <div className="flex justify-center mt-6">
//           <button className="relative border border-orange-500 bg-orange-500 px-6 py-3 w-full md:w-40 text-white rounded-lg overflow-hidden group">
//             <span className="absolute inset-0 bg-orange-600 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out"></span>
//             <span className="relative z-10">Book Now</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Four;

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

     
      <div className="absolute inset-0 mt-12 md:mt-15 flex flex-col px-4 sm:ml-50 md:ml-100">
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
