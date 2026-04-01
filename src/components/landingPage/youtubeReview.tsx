"use client";
import SectionHeader from "../general/sectionHeader";
import { youtubeReviews } from "@/utils/constant";
import { SwiperSlide } from "swiper/react";
import { useJsEnabled } from "@/hooks/useJsEnabled";
import CustomSwiper from "../general/customSwiper";
import YoutubeReviewCard from "./youtubeCard";

function YoutubeReviews() {
  const jsEnabled = useJsEnabled();

  return (
    <div>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 lg:py-6">
        <div className="flex flex-col">
          <div className="flex flex-row items-center justify-between gap-4 ">
            <SectionHeader title="See Cars in Action" alignLeft subtitle="" />
          </div>
          <div className=" text-sm sm:text-base md:text-lg text-gray-500 px-3 ">
            Explore in-depth reviews, test drives, and comparisons on YouTube.
          </div>
        </div>

        <div className="mt-3 lg:mt-6 px-3">
          {!jsEnabled ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
              {youtubeReviews.map((video) => (
                <YoutubeReviewCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <CustomSwiper>
              {youtubeReviews.map((video) => (
                <SwiperSlide key={video.id} style={{ width: "350px" }}>
                  <YoutubeReviewCard video={video} />
                </SwiperSlide>
              ))}
            </CustomSwiper>
          )}
        </div>
      </div>
    </div>
  );
}

export default YoutubeReviews;
