"use client";

import { SwiperSlide } from "swiper/react";
import { feedBackData } from "@/utils/constant";
import TestimonialCard from "../feedback/feedbackCard";
import CustomSwiper from "../general/customSwiper";
import { useJsEnabled } from "@/hooks/useJsEnabled";

export default function FeedbackSlider() {
  const jsEnabled = useJsEnabled();
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-2xl sm:text-2xl md:text-3xl flex items-center justify-center my-10 font-semibold text-[#21282C]">
        CUSTOMER FEEDBACK
      </div>
      <div className="min-h-[360px]">
        {!jsEnabled ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-14 ">
            {feedBackData.map((item, index) => (
              <TestimonialCard key={index} data={item} />
            ))}
          </div>
        ) : (
          <CustomSwiper>
            {feedBackData.map((item, index) => (
              <SwiperSlide key={index} style={{ width: "350px" }}>
                <TestimonialCard data={item} />
              </SwiperSlide>
            ))}
          </CustomSwiper>
        )}
      </div>
    </div>
  );
}
