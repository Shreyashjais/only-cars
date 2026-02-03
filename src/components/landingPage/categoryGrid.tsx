"use client";

import { BY_BODY, BY_PRICE, TabName, VIEW_ALL, tabs } from "@/utils/constant";
import { Brand, City } from "@/utils/interface";
import { useState } from "react";

type Props = {
  brands: Brand[];
  cities: City[];
};

export default function PopularUsedCars({ brands, cities }: Props) {
  const [activeTab, setActiveTab] = useState<TabName>("VIEW ALL");
  const gridData: Record<TabName, string[]> = {
    "VIEW ALL": VIEW_ALL,
    "BY PRICE": BY_PRICE,
    "BY BODY": BY_BODY,
    "BY CITY": cities.map((city) => city.name),
    "BY BRAND": brands.map((brand) => brand.name),
  };

  return (
    <section className="w-full mt-4 lg:mt-10 py-4 lg:py-10 px-6 lg:px-14 ">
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
        {gridData[activeTab].map((item: string) => (
          <div
            key={item}
            className="border border-gray-300 h-32 flex items-center justify-center hover:shadow-md transition cursor-pointer"
          >
            <p className="font-semibold text-gray-800 text-sm tracking-wide">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
