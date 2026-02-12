"use client";

import { FaShieldAlt, FaSearch, FaArrowRight } from "react-icons/fa";
import { MdDirectionsCar } from "react-icons/md";
import { quickFilters } from "@/utils/constant";
import Image from "next/image";
import { useState } from "react";
import AddLeadModal from "../leads/addLeadModal";

function BuyCarCard() {
  return (
    <div className="w-full lg:w-1/2 p-8 bg-[#F8FAFC] rounded-xl relative">
      <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:shadow-lg transition">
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
          className="w-full border rounded-lg py-2 lg:py-3 pl-10 lg:pl-12 pr-4 border-gray-300 bg-gray-50 outline-none text-sm lg:text-md"
        />
        <FaSearch className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-500" />
      </div>

      <div className="flex gap-3 mt-5 flex-wrap">
        {quickFilters.map((item) => (
          <button
            key={item}
            className="px-4 py-2 text-xs border border-gray-300 rounded-lg hover:bg-gray-100 transition"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function SellCarCard() {
  const [showAddLeadModal, setShowAddLeadMoal] = useState(false);
  return (
    <div className="w-full lg:w-1/2 p-4 lg:p-8 bg-[#0A1C3A] text-white relative rounded-xl">
      <div className="absolute top-4 right-4 bg-orange-500 text-xs font-bold px-3 py-1 rounded-md">
        BEST PRICE
      </div>

      <h3 className="text-xl font-bold">Sell your Car</h3>
      <p className="text-sm text-gray-300 mt-1">
        Get an instant valuation & sell from home in 1 hour.
      </p>

      <div className="bg-[#0E294B] rounded-xl p-4 mt-6">
        <div className="text-xs text-gray-400 mb-2">DL</div>
        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
          <div className="h-full bg-linear-to-r from-blue-400 to-orange-500 w-1/2" />
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Calculating best market price…
        </p>
      </div>

      <button onClick={()=>{setShowAddLeadMoal(true)}} className="mt-6 h-10 lg:h-12 w-full bg-white text-[#0A1C3A] cursor-pointer  rounded-xl font-semibold hover:bg-gray-100 transition-all active:scale-95">
        Get Car Valuation
      </button>
      <AddLeadModal
        open={showAddLeadModal}
        onClose={() => setShowAddLeadMoal(false)}
      />
    </div>
  );
}

function HeroCards() {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-2xl flex flex-col lg:flex-row gap-4 lg:w-[85%]">
      <BuyCarCard />
      <SellCarCard />
    </div>
  );
}

export default function HeroBanner() {
  return (
    <>
      <section
        className="relative w-full min-h-[40vh] lg:min-h-[80vh] bg-cover bg-center flex items-center"
      >
        <Image
          src="/assets/banner.jpg"
          alt="Buy or sell cars banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-10">
          <h1 className="text-white text-2xl md:text-4xl lg:text-6xl font-bold leading-tight max-w-3xl">
            Buy or Sell your next <br />
            car with <span className="text-[#0051AD]">confidence.</span>
          </h1>

          <div className="flex items-center gap-5 mt-5 text-white font-medium text-sm">
            <span className="flex items-center gap-2">
              <FaShieldAlt /> 300–point inspection
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-2">
              <MdDirectionsCar /> RC Transfer Help
            </span>
          </div>

          <div className="hidden lg:block mt-10">
            <HeroCards />
          </div>
        </div>
      </section>

      <div className="lg:hidden max-w-7xl mx-auto px-6 mt-8">
        <HeroCards />
      </div>
    </>
  );
}
