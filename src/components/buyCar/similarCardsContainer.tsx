"use client";

import { carCardData } from "@/utils/constant";
import { SwiperSlide } from "swiper/react";
import { useJsEnabled } from "@/hooks/useJsEnabled";
import SimilarCarCard from "./similarCarCard";
import CustomSwiper from "../general/customSwiper";



function SimilarCardsContainer() {
  const mounted = useJsEnabled();

  return (
    <section className="mt-14">
      <h2 className="text-2xl font-semibold mb-6">
        Similar Cars You Might Like
      </h2>

      <div className="min-h-[360px]">
        {!mounted ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5  mt-10">
            {carCardData.map((car) => (
              <SimilarCarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <CustomSwiper>
            {carCardData.map((car) => (
              <SwiperSlide key={car.id} style={{ width: "350px" }}>
                <SimilarCarCard car={car} />
              </SwiperSlide>
            ))}
          </CustomSwiper>
        )}
      </div>
    </section>
  );
}

export default SimilarCardsContainer;
