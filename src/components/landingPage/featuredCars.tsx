"use client";
import { useState } from "react";
import SectionHeader from "../general/sectionHeader";
import { carData, featuredTabs } from "@/utils/constant";
import CustomTabs from "../general/tabs";
import { SwiperSlide } from "swiper/react";
import CarCard from "../cars/carsCard";
import Link from "next/link";
import { useJsEnabled } from "@/hooks/useJsEnabled";
import CustomSwiper from "../general/customSwiper";

function FeaturedCars() {
  const [activeTab, setActiveTab] = useState("latest");
  const jsEnabled = useJsEnabled();

  return (
    <div>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 ">
        <div className="flex flex-col">
          <div className="flex flex-row items-center justify-between gap-4 ">
            <SectionHeader title="Featured Cars" alignLeft subtitle="" />

            <Link href="/buyCars" className="shrink-0">
              <button
                className="px-3 md:px-8 py-2.5 md:py-3 my-5 md:text-lg text-sm
      border-2 border-[#0051AD] text-[#0051AD]
      rounded-lg font-semibold tracking-wide
      hover:shadow-md transition-all duration-200 active:scale-95 cursor-pointer"
              >
                View All Cars
              </button>
            </Link>
          </div>
          <div className=" text-sm sm:text-base md:text-lg text-gray-500 px-3 mb-4">
            Handpicked certified cars with complete inspection reports and
            warranty
          </div>
        </div>

        <div className="mt-3 lg:mt-6">
          <CustomTabs
            tabs={featuredTabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>

        <div className="mt-3 lg:mt-6 px-3">
          {!jsEnabled ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
              {carData.map((car, idx) => (
                <CarCard key={idx} {...car} />
              ))}
            </div>
          ) : (
            <CustomSwiper>
              {carData.map((car, idx) => (
                <SwiperSlide key={idx} style={{ width: "350px" }}>
                  <CarCard {...car} />
                </SwiperSlide>
              ))}
            </CustomSwiper>
          )}
        </div>
      </div>
    </div>
  );
}

export default FeaturedCars;
