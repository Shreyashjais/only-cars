"use client";
import { useState } from "react";
import SectionHeader from "../general/sectionHeader";
import { carData, featuredTabs } from "@/utils/constant";
import CustomTabs from "../general/tabs";
import CustomSwiper from "../general/customSwiper";
import { SwiperSlide } from "swiper/react";
import CarCard from "../cars/carsCard";
import Link from "next/link";

function FeaturedCars() {
  const [activeTab, setActiveTab] = useState("latest");

  return (
    <div>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <SectionHeader
            title="Featured Cars"
            alignLeft={true}
            subtitle="Handpicked certified cars with complete inspection reports and warranty"
          />
          <Link href="/buyCars">
            <button className="px-8 py-3 border-2 border-[#0051AD] text-[#0051AD] cursor-pointer rounded-lg font-semibold hover:shadow-md transition-all duration-200 active:scale-95 tracking-wide">
              View All Cars
            </button>
          </Link>
        </div>

        <div className="mt-6">
          <CustomTabs
            tabs={featuredTabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>

        <div className="mt-6 pb-4 px-3">
          <CustomSwiper>
            {carData.map((car, idx) => (
              <SwiperSlide key={idx} style={{ width: "350px" }}>
                <CarCard {...car} />
              </SwiperSlide>
            ))}
          </CustomSwiper>
        </div>
      </div>
    </div>
  );
}

export default FeaturedCars;
