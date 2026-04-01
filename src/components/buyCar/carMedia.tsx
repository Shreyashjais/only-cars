"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { FaRegCirclePlay } from "react-icons/fa6";
import { TbView360Number } from "react-icons/tb";
import { motion, AnimatePresence } from "framer-motion";

type MediaType = "image" | "video" | "360";
type TabType = "photos" | "video" | "view360";

interface MediaItem {
  type: MediaType;
  src: string;
  poster?: string;
}

interface Props {
  media: MediaItem[];
  onSelect?: (media: MediaItem) => void;
}

const TAB_LIMIT = 3;

export default function CarMediaSection({ media, onSelect }: Props) {
  const [activeTab, setActiveTab] = useState<TabType>("photos");
  const [showAll, setShowAll] = useState(false);

  const tabMedia = useMemo(() => {
    if (activeTab === "photos") return media.filter((m) => m.type === "image");
    if (activeTab === "video") return media.filter((m) => m.type === "video");
    return media.filter((m) => m.type === "360");
  }, [activeTab, media]);

  const visibleMedia = showAll ? tabMedia : tabMedia.slice(0, TAB_LIMIT);

  const extraCount = tabMedia.length - TAB_LIMIT;

  return (
    <div className="space-y-4 w-full max-w-8xl">
      <div className="flex gap-6 border-b border-gray-300 max-w-6xl">
        {[
          { key: "photos", label: "Photos" },
          { key: "video", label: "Video" },
          { key: "view360", label: "360° View" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              setActiveTab(tab.key as TabType);
              setShowAll(false);
            }}
            className={clsx(
              "pb-3 text-sm font-medium cursor-pointer",
              activeTab === tab.key
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <motion.div layout className="overflow-hidden">
        <motion.div layout className="flex gap-3 flex-wrap">
          <AnimatePresence>
            {visibleMedia.map((item, index) => (
              <motion.div
                key={index}
                layout="position"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                onClick={() => onSelect?.(item)}
                className="relative w-[90px] h-[72px] rounded-lg overflow-hidden cursor-pointer bg-gray-100 flex items-center justify-center"
              >
                {item.type === "image" && (
                  <Image
                    src={item.src}
                    alt={`media-${index}`}
                    fill
                    className="object-cover"
                  />
                )}

                {item.type === "video" && (
                  <>
                    <Image
                      src={item.poster || "/assets/video-thumb.jpg"}
                      alt="video"
                      fill
                      className="object-cover"
                    />
                    <span className="absolute text-white text-lg font-bold">
                      <FaRegCirclePlay size={20} />
                    </span>
                  </>
                )}

                {item.type === "360" && (
                  <>
                    <Image
                      src={item.poster || "/assets/360-thumb.jpg"}
                      alt="360"
                      fill
                      className="object-cover"
                    />
                    <span className="absolute text-white text-xs font-semibold">
                      <TbView360Number size={25} />
                    </span>
                  </>
                )}
              </motion.div>
            ))}
            {!showAll && extraCount > 0 && (
              <motion.div
                key="extra"
                layout="position"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                onClick={() => setShowAll(true)}
                className="h-[72px] w-[90px] rounded-lg bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200"
              >
                +{extraCount}
              </motion.div>
            )}

            {showAll && tabMedia.length > TAB_LIMIT && (
              <motion.div
                key="less"
                layout="position"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                onClick={() => setShowAll(false)}
                className="h-[72px] w-[90px] rounded-lg bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-200"
              >
                Show less
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
