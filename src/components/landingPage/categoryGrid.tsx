"use client";

import { useState } from "react";
import { FaMapMarkerAlt, FaCarSide, FaTags } from "react-icons/fa";
import { GiCarDoor } from "react-icons/gi";

const tabs = [
  { name: "VIEW ALL" },
  { name: "BY CITY", icon: <FaMapMarkerAlt /> },
  { name: "BY BRAND", icon: <FaTags /> },
  { name: "BY PRICE", icon: <FaCarSide /> },
  { name: "BY BODY", icon: <GiCarDoor /> },
];


const gridData: Record<string, string[]> = {
  "VIEW ALL": [
    "UNDER 1 LAKH",
    "₹1 TO ₹2 LAKHS",
    "₹3 TO ₹4 LAKHS",
    "₹4 TO ₹5 LAKHS",
    "₹6 TO ₹8 LAKHS",
    "₹8 TO ₹12 LAKHS",
    "₹12 TO ₹20 LAKHS",
    "20 LAKHS AND ABOVE",
  ],

  "BY CITY": [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Pune",
    "Chennai",
    "Ahmedabad",
    "Kolkata",
  ],

  "BY BRAND": [
    "Maruti Suzuki",
    "Hyundai",
    "Tata",
    "Honda",
    "Mahindra",
    "Kia",
    "Toyota",
    "Renault",
  ],

  "BY PRICE": [
    "UNDER 1 LAKH",
    "₹1 TO ₹2 LAKHS",
    "₹3 TO ₹4 LAKHS",
    "₹4 TO ₹5 LAKHS",
    "₹6 TO ₹8 LAKHS",
    "₹8 TO ₹12 LAKHS",
    "₹12 TO ₹20 LAKHS",
    "20 LAKHS AND ABOVE",
  ],

  "BY BODY": [
    "Hatchback",
    "Sedan",
    "SUV",
    "MUV",
    "Luxury",
    "Convertible",
    "Coupe",
    "Pickup",
  ],
};

export default function PopularUsedCars() {
  const [activeTab, setActiveTab] = useState("BY PRICE");

  return (
    <section className="w-full  mt-16 py-10 px-6 lg:px-14">
 
      <h2 className="text-center text-3xl font-bold text-[#1A1A1A] tracking-wide">
        POPULAR USED CARS
      </h2>
      <div className="flex justify-center gap-3 mt-10 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex items-center gap-2 px-6 py-3 border rounded-sm cursor-pointer text-sm font-medium transition relative
              ${
                activeTab === tab.name
                  ? "bg-[#0051AD] text-white"
                  : "bg-white text-gray-700"
              }`}
          >
            {tab.icon && <span>{tab.icon}</span>}
            {tab.name}

            {activeTab === tab.name && (
              <span className="absolute w-3 h-2 bg-[#0051AD] bottom-[-8px] left-1/2 transform -translate-x-1/2 rounded-b-sm"></span>
            )}
          </button>
        ))}
      </div>

 
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10 items-center max-w-7xl mx-auto">
        {gridData[activeTab].map((item, index) => (
          <div
            key={index}
            className="border border-gray-300 h-32 flex items-center justify-center hover:shadow-md transition cursor-pointer"
          >
            <p className="font-semibold text-gray-800 text-sm tracking-wide">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
