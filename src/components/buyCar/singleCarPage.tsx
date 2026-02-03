"use client";

import { useState } from "react";
import { CarDetail, MediaType } from "@/utils/interface";
import CarPriceCard from "@/components/buyCar/carPriceCard";
import CarHeroMedia from "@/components/buyCar/carHeroMedia";
import CarOverview from "@/components/buyCar/carOverview";
import dynamic from "next/dynamic";


const CarMediaSection = dynamic(() => import("@/components/buyCar/carMedia"));
const CarInspection = dynamic(() => import("@/components/buyCar/carInspection"));
const SimilarCardsContainer = dynamic(() => import("@/components/buyCar/similarCardsContainer"));

interface Props {
  car: CarDetail;
}

export default function SingleCarPage({ car }: Props) {
  const [activeMedia, setActiveMedia] = useState<{
    type: MediaType;
    src: string;
  }>(car.gallery.media.find((m) => m.type === "image")!);

  return (
    <>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-3 lg:col-span-2 space-y-6">
          <CarHeroMedia media={activeMedia} slug={car.slug} />

          <CarMediaSection
            media={car.gallery.media}
            onSelect={setActiveMedia}
          />
        </div>

      
        <div className="col-span-3 lg:col-span-1">
          <CarPriceCard car={car} />
        </div>

        <div className="col-span-3 space-y-10 mt-10">
          <CarOverview car={car} />
          <CarInspection report={car.inspectionReport} />
        </div>
      </div>

      <SimilarCardsContainer />
    </>
  );
}
