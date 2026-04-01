"use client"
import SectionHeader from "../general/sectionHeader";
import TestimonialCard from "../feedback/feedbackCard";
import { dealerFeedBackData} from "@/utils/constant";
import CustomSwiper from "../general/customSwiper";
import { SwiperSlide } from "swiper/react";
import { useJsEnabled } from "@/hooks/useJsEnabled";

function DealerFeedback() {
    const jsEnabled = useJsEnabled();
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 lg:py-10 ">
      <SectionHeader
        title="Trusted by Leading Dealers"
        subtitle="See what our dealer partners have to say"
      />
       <div className="min-h-[360px]">
        {!jsEnabled ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-14 ">
            {dealerFeedBackData.map((item, index) => (
              <TestimonialCard key={index} data={item} />
            ))}
          </div>
        ) : (
          <CustomSwiper>
            {dealerFeedBackData.map((item, index) => (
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

export default DealerFeedback;
