"use client";

import { useState } from "react";
import SectionHeader from "../general/sectionHeader";
import CustomTabs from "../general/tabs";
import { SwiperSlide } from "swiper/react";
import Link from "next/link";
import { useJsEnabled } from "@/hooks/useJsEnabled";
import CustomSwiper from "../general/customSwiper";
import { CarListing } from "@/utils/interface";
import CarCard from "../cars/carsCard";

interface Props {
  title: string;
  tabs?: { key: string; label: string }[];
  defaultTab?: string;
  cars: CarListing[];
  subtitle?: string;
}

export default function CarCategorySection({
  title,
  tabs,
  defaultTab,
  cars,
  subtitle,
}: Props) {
  const [activeTab, setActiveTab] = useState<string | undefined>(defaultTab);
  const jsEnabled = useJsEnabled();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-row justify-between gap-4">
        <SectionHeader title={title} alignLeft subtitle=""/>
        <Link href="/buyCars" className="shrink-0">
          <button
            className="px-2 md:px-8 py-1.5 md:py-3 my-5 md:text-lg text-sm
            border-2 border-[#0051AD] text-[#0051AD]
            rounded-lg font-semibold tracking-wide
            hover:shadow-md transition-all duration-200 active:scale-95 cursor-pointer"
          >
            View All Cars
          </button>
        </Link>
      </div>
      <div className="text-sm sm:text-base md:text-lg text-gray-500 px-3 mb-4">
        {subtitle}
      </div>

      {tabs && (
        <div className="mt-3 lg:mt-6">
          <CustomTabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      )}
      <div className="mt-3 lg:mt-6 px-3">
        {!jsEnabled ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {cars.map((car, idx) => (
              <CarCard key={idx} {...car} />
            ))}
          </div>
        ) : (
          <CustomSwiper>
            {cars.map((car, idx) => (
              <SwiperSlide key={idx} style={{ width: "350px" }}>
                <CarCard {...car} />
              </SwiperSlide>
            ))}
          </CustomSwiper>
        )}
      </div>
    </div>
  );
}
