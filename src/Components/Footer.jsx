import React from 'react';
import { FaTwitter } from "react-icons/fa6";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { TbWorld } from "react-icons/tb";

const Footer = () => {
  return (
    <div
      className="bg-cover bg-center bg-no-repeat relative md:mt-20 mt-20"
      style={{ backgroundImage:
          "url('https://preview.colorlib.com/theme/allfood/assets/img/gallery/section_bg02.png')",
      }}
    >
     
      <div className="absolute inset-0 bg-black/60"></div>

     
      <div className="relative z-10">
       
        <div>
          <img src="https://preview.colorlib.com/theme/allfood/assets/img/logo/logo2_footer.png"
            className="p-6 md:p-10 ml-6 md:ml-20 w-40 md:w-60" />
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-6 md:px-20 mt-6 md:mt-10">
        
          <div className="text-white space-y-3">
            <p className="text-lg font-semibold">Navigation</p>
            <p className="mt-4">Home</p>
            <p>Events</p>
            <p>Testimonial</p>
            <p>Categories</p>
            <p>Contacts</p>
          </div>

          
          <div className="text-white space-y-3">
            <p className="font-semibold text-lg">Useful Links</p>
            <p className="mt-4">Registration</p>
            <p>Login</p>
            <p>Policy</p>
            <p>Terms & Conditions</p>
          </div>

          
          <div>
            <p className="text-white text-lg font-semibold">Instagram Feed</p>
            <div>
              <div className="flex size-20 mt-4 space-x-2">
                <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/instagram1.png"  />
                <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/instagram2.png" />
                <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/instagram3.png" />
              </div>
              <div className="flex size-20 mt-2 space-x-2 ">
                <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/instagram4.png"/>
                <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/instagram5.png" />
                <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/instagram6.png" />
              </div>
            </div>
          </div>
        </div>

        
        <div className="flex flex-col md:flex-row justify-between items-center mt-10 px-6 md:px-20 py-6 border-t border-gray-700">
          <div>
            <p className="text-gray-300 text-center md:text-left text-sm">
              Copyright ©2025 All rights reserved, This template is made with by
              <span className="text-orange-500"> Colorlib</span>
            </p>
          </div>

          <div>
            <p className="text-white flex gap-5 justify-center md:justify-end text-lg">
              Follow Us <FaTwitter /> <FaFacebookF /> <TbWorld /> <FaInstagram />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
