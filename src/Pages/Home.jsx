import React from "react";
import Images from "../assets/Images/Home.webp";

const Home = () => {
  return (
    <section className="relative w-full">
    
      <div className="w-full h-[60vh] md:h-[90vh]">
        <img
          src={Images} className="w-full h-full object-cover"/>
      </div>

    
      <div className="absolute inset-0 z-10 flex items-center md:mr-70">
        <div className="w-full max-w-6xl mx-auto p-3">
         
          <div className="mt-55 md:p-12 flex flex-col md:items-start">
            <p className="text-orange-400 font-medium md:text-base">
              Discover Your Taste
            </p>

            <h1 className="mt-3 text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              We believe good food
              <br className="hidden md:block" />
              offers great smiles
            </h1>

            <div className="mt-4 max-w-xl text-sm md:text-base">
              <p>
                Explicabo neque et asperiores eligendi iure eveniet quia optio
                exercitationem tenetur quae nam.
              </p>
              <p className="mt-2">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              </p>
            </div>

            <div className="mt-6">
              <button className="relative inline-flex items-center px-5 py-3 bg-orange-500 text-white font-medium rounded-md overflow-hidden group">
                <span className="absolute inset-0 bg-orange-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
                <span className="relative">Reservation</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
