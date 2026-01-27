"use client";

import Image from "next/image";
import { useState } from "react";
import clsx from "clsx";

interface Props {
  images: string[];
}

type TabType = "photos" | "view360" | "video";

export default function CarMediaSection({ images }: Props) {
  const [activeTab, setActiveTab] = useState<TabType>("photos");
  const visibleImages = images.slice(0, 5);
  const extraCount = images.length - visibleImages.length;

  return (
    <div className="space-y-4 w-full  max-w-8xl">
      <div className="flex gap-6 border-b border-gray-300 max-w-6xl ">
        {[
          { key: "photos", label: "Photos" },
          { key: "view360", label: "360° View" },
          { key: "video", label: "Video" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as TabType)}
            className={clsx(
              "pb-3 text-sm font-medium cursor-pointer",
              activeTab === tab.key
                ? "text-blue-600 border-b-2  border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "photos" && (
        <div className="max-w-8xl w-full  gap-3 flex">
          {visibleImages.map((img, index) => (
            <div
              key={index}
              className={clsx(
                "relative w-[90px] h-[72px] rounded-lg overflow-hidden cursor-pointer"
              )}
            >
              <Image
                src={img}
                alt={`car-${index}`}
                loading="lazy"
                fill
                className="object-cover"
              />
            </div>
          ))}

          {extraCount > 0 && (
            <div className="h-[72px] w-[90px] rounded-lg bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200">
              +{extraCount} Photos
            </div>
          )}
        </div>
      )}

      {activeTab === "view360" && (
        <div className="h-[120px] flex items-center justify-center text-gray-500 text-sm">
          360° View coming soon
        </div>
      )}

      {activeTab === "video" && (
        <div className="h-[120px] flex items-center justify-center text-gray-500 text-sm">
          Video coming soon
        </div>
      )}
    </div>
  );
}
