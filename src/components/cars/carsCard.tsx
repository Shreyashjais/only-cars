"use client";
import React from "react";
import Image from "next/image";
import { GoShieldCheck } from "react-icons/go";
import { CiCalendar, CiLocationOn } from "react-icons/ci";
import { PiSpeedometerLight } from "react-icons/pi";
import { FaGasPump, FaHeart, FaRegHeart } from "react-icons/fa6";
import Link from "next/link";

interface CarCardProps {
  image: string;
  title: string;
  owner: string;
  year: string | number;
  kms: string;
  fuel: string;
  location: string;
  price: string;
  certified?: boolean;
  slug?: string;
  wishlisted?: boolean;
}

const CarCard: React.FC<CarCardProps> = ({
  image,
  title,
  owner,
  year,
  kms,
  fuel,
  location,
  price,
  slug,
  certified = true,
  wishlisted = false,
}) => {
  return (
    <div className=" group w-full bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
     <div className="relative overflow-hidden">
  <Image
    src={image}
    alt={title}
    width={400}
    height={200}
    loading="lazy"
    className="w-full h-[180px] object-cover transition-transform duration-500 group-hover:scale-115"
  />

  <div className="absolute top-3 left-3 flex flex-col gap-1">
    {certified && (
      <span className="text-xs font-semibold bg-[#105F7A] text-white px-3 py-1 rounded-lg flex items-center gap-1">
        <GoShieldCheck /> Certified
      </span>
    )}
  </div>

  <div className="absolute bottom-3 left-3 flex flex-col gap-1">
    <span className="bg-white text-[#21282c] px-2 py-[2px] rounded text-xs font-medium shadow-sm">
      {owner}
    </span>
  </div>

  <div className="absolute top-3 right-3 p-2 rounded-full cursor-pointer">
    {wishlisted ? (
      <FaHeart className="text-red-500 text-lg" />
    ) : (
      <FaRegHeart className="text-white text-lg" />
    )}
  </div>
</div>

      <h3 className="px-4 mt-3 text-[15px] font-semibold text-[#21282c] leading-tight">
        {title}
      </h3>

      <div className="px-4 mt-2 text-sm text-gray-600 flex justify-between items-center">
        <span className="flex items-center gap-1">
          <CiCalendar className="text-[18px]" />
          {year}
        </span>
        <span className="flex items-center gap-1">
          <PiSpeedometerLight className="text-[18px]" />
          {kms} km
        </span>
        <span className="flex items-center gap-1">
          <FaGasPump className="text-[16px]" />
          {fuel}
        </span>
      </div>

      <div className="px-4 mt-2 flex items-center gap-1 text-sm text-gray-600">
        <CiLocationOn className="text-[18px]" />
        {location}
      </div>

      <div className="border-t border-gray-200 my-3 mx-3"></div>

      <div className="px-4 pb-4 flex justify-between items-center">
        <p className="text-xl font-bold text-[#21282c]">{price}</p>
        <Link href={`/buyCars/${slug}`}>
          <button
            className="px-4 py-2 text-sm active:scale-95 duration-200 transition-all bg-[#0051AD] text-white rounded-lg 
       cursor-pointer font-medium hover:shadow-md "
          >
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CarCard;
