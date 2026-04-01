"use client";

import { YoutubeReview } from "@/utils/interface";
import Image from "next/image";
import Link from "next/link";
import { FaEye } from "react-icons/fa";

interface YoutubeReviewCardProps {
  video: YoutubeReview;
}

export default function YoutubeReviewCard({
  video,
}: YoutubeReviewCardProps) {
  return (
    <Link
      href={video.youtubeUrl}
      target="_blank"
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col h-full group"
    >
      <div className="relative w-full h-[200px] shrink-0 overflow-hidden">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-115"
        />

        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
          {video.duration}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-[#21282c] line-clamp-1 min-h-[40px]">
          {video.title}
        </h3>

        <p className="text-sm text-gray-500 my-2">{video.channel}</p>

        <div className="flex items-center gap-2 text-sm text-gray-500 mt-auto">
          <FaEye className="text-[11px]" />
          <span>{video.views} views</span>
          <span>•</span>
          <span>{video.uploaded}</span>
        </div>
      </div>
    </Link>
  );
}