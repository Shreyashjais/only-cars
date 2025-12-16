"use client";

import { FaShieldAlt, FaSearch, FaArrowRight } from "react-icons/fa";
import { MdDirectionsCar } from "react-icons/md";

export default function HeroBanner() {
  return (
    <div>
      <section
      className="relative w-full h-[40vh] lg:h-[80vh] bg-cover bg-center bg-no-repeat flex items-center"
      style={{ backgroundImage: "url('/assets/banner.jpg')" }}
    >
     
      <div className="absolute inset-0  bg-opacity-40"></div>
      <div></div>

      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-10">
       
        <h1 className="text-white text-4xl mr-10 lg:text-6xl font-bold leading-tight max-w-3xl">
          Buy or Sell your next <br />
          car with <span className="text-[#0C67FF]">confidence.</span>
        </h1>

       
        <div className="flex items-center gap-5 mt-5 text-white font-medium text-sm">
          <span className="flex items-center gap-2">
            <FaShieldAlt className="text-white" /> 300–point inspection
          </span>
          <span className="text-gray-300">•</span>
          <span className="flex items-center gap-2">
            <MdDirectionsCar className="text-white" /> RC Transfer Help
          </span>
        </div>

        
        <div className="mt-10 hidden lg:flex bg-[#FFFFFF] p-4 rounded-2xl shadow-2xl  flex-col lg:flex-row overflow-hidden w-full lg:w-[85%]">
          
          
          <div className="w-full lg:w-1/2 p-8 bg-[#F8FAFC] rounded-xl relative  mr-2">
          <button
    className="
      absolute top-4 right-4 
      w-10 h-10 rounded-full 
      bg-white shadow-md 
      flex items-center justify-center 
      hover:shadow-lg transition 
      cursor-pointer
    "
  >
    <FaArrowRight className="text-[#0C67FF] text-lg" />
  </button>
            <h3 className="text-xl font-bold text-[#0F172A]">Buy a Car</h3>
            <p className="text-sm text-gray-500 mt-1">
              Explore 5000+ certified cars with 7–day return policy.
            </p>

           
            <div className="mt-5 relative">
              <input
                type="text"
                placeholder="Search by brand or model..."
                className="w-full border rounded-lg py-3 pl-12 pr-4 border-gray-300 bg-gray-50 outline-none"
              />
              <FaSearch className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-500" />
            </div>

           
            <div className="flex gap-3 mt-5 flex-wrap">
              {["SUVs", "Under ₹5L", "Automatic"].map((item, index) => (
                <button
                  key={index}
                  className="px-4 py-2 text-xs border cursor-pointer border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

         
          <div className="w-full lg:w-1/2 p-8 bg-[#0A1C3A] text-white relative rounded-xl">
            <div className="absolute top-5 right-5 bg-orange-500 text-xs font-bold px-3 py-1 rounded-md">
              BEST PRICE
            </div>

            <h3 className="text-xl font-bold">Sell your Car</h3>
            <p className="text-sm text-gray-300 mt-1">
              Get an instant valuation & sell from home in 1 hour.
            </p>

           
            <div className="bg-[#0E294B] rounded-xl p-4 mt-6">
              <div className="text-xs text-gray-400 mb-2">DL</div>
              <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-linear-to-r from-blue-400 to-orange-500 w-1/2"></div>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Calculating best market price…
              </p>
            </div>

          
            <button className="mt-6 w-full cursor-pointer active:scale-95 duration-200 bg-white text-[#0A1C3A] py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all">
              Get Car Valuation
            </button>
          </div>
        </div>
      </div>
    </section>
    <div className="mt-10 flex lg:hidden bg-[#FFFFFF] p-4 rounded-2xl   flex-col lg:flex-row overflow-hidden w-full lg:w-[85%]">
          
          
          <div className="w-full lg:w-1/2 p-8 bg-[#F8FAFC] rounded-xl relative  mr-2">
          <button
    className="
      absolute top-4 right-4 
      w-10 h-10 rounded-full 
      bg-white shadow-md 
      flex items-center justify-center 
      hover:shadow-lg transition 
      cursor-pointer
    "
  >
    <FaArrowRight className="text-[#0C67FF] text-lg" />
  </button>
            <h3 className="text-xl font-bold text-[#0F172A]">Buy a Car</h3>
            <p className="text-sm text-gray-500 mt-1">
              Explore 5000+ certified cars with 7–day return policy.
            </p>

           
            <div className="mt-5 relative">
              <input
                type="text"
                placeholder="Search by brand or model..."
                className="w-full border rounded-lg py-3 pl-12 pr-4 border-gray-300 bg-gray-50 outline-none"
              />
              <FaSearch className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-500" />
            </div>

           
            <div className="flex gap-3 mt-5 flex-wrap">
              {["SUVs", "Under ₹5L", "Automatic"].map((item, index) => (
                <button
                  key={index}
                  className="px-4 py-2 text-xs border cursor-pointer border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

         
          <div className="w-full lg:w-1/2 p-8 bg-[#0A1C3A] text-white relative rounded-xl">
            <div className="absolute top-5 right-5 bg-orange-500 text-xs font-bold px-3 py-1 rounded-md">
              BEST PRICE
            </div>

            <h3 className="text-xl font-bold">Sell your Car</h3>
            <p className="text-sm text-gray-300 mt-1">
              Get an instant valuation & sell from home in 1 hour.
            </p>

           
            <div className="bg-[#0E294B] rounded-xl p-4 mt-6">
              <div className="text-xs text-gray-400 mb-2">DL</div>
              <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-linear-to-r from-blue-400 to-orange-500 w-1/2"></div>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Calculating best market price…
              </p>
            </div>

          
            <button className="mt-6 w-full cursor-pointer bg-white duration-200 text-[#0A1C3A] py-3 rounded-xl font-semibold active:scale-95 hover:bg-gray-100 transition-all">
              Get Car Valuation
            </button>
          </div>
        </div>
    </div>
    
  );
}
