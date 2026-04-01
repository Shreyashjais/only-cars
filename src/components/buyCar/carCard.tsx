import Image from "next/image";
import Link from "next/link";
import { BsFuelPump } from "react-icons/bs";
import { GiGearStick } from "react-icons/gi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { PiSpeedometer } from "react-icons/pi";
import GeneralButton from "../general/generalButton";
import { memo } from "react";
import { Car } from "@/utils/interface";
import { FaHeart, FaRegHeart } from "react-icons/fa6";

type Props = {
  car: Car;
};

const handleReserve = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.preventDefault();
  e.stopPropagation();
  console.log("ok");
};

function CarCard({ car }: Props) {
  return (
    <div
      className="flex group flex-col h-full rounded-xl shadow-sm bg-white overflow-hidden
      transition hover:shadow-md"
    >
      <div className="relative overflow-hidden">
        <Image
          src={car.image}
          alt={car.title}
          width={500}
          height={300}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-115"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {car.certified && (
            <span className="bg-[#3bba69] text-white text-xs px-2 py-1 rounded-md">
              Certified
            </span>
          )}
          <span className="bg-[#e5e7eb] text-[#1f232e] text-xs px-2 py-1 rounded-md">
            {car.owner}
          </span>
        </div>

        <div
          className="absolute top-3 right-12 bg-white px-2 py-1 rounded-md
    text-sm font-semibold shadow"
        >
          ⭐ {car.rating}
        </div>
        <button
          className="absolute top-2 right-2 bg-transparent p-2
    hover:scale-110 transition cursor-pointer"
        >
          {car.wishlisted ? (
            <FaHeart className="text-red-500 text-lg" />
          ) : (
            <FaRegHeart className="text-white text-lg" />
          )}
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-lg">{car.title}</h3>

        <p className="text-[#0051ad] font-bold text-xl mt-1">
          ₹{car.price}
          <span className="text-gray-500 text-sm font-normal ml-3">
            EMI from ₹{car.emi}
          </span>
        </p>

        <div className="flex flex-wrap gap-x-4 gap-y-2 text-gray-600 text-sm mt-3">
          <div className="flex items-center gap-1">
            <PiSpeedometer /> {car.kms}
          </div>
          <div className="flex items-center gap-1">
            <BsFuelPump /> {car.fuel}
          </div>
          <div className="flex items-center gap-1">
            <GiGearStick /> {car.transmission}
          </div>
          <span>{car.year}</span>
        </div>

        <div className="flex items-center gap-1 text-gray-600 text-sm mt-3">
          <HiOutlineLocationMarker />
          {car.location}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-auto pt-4">
          <Link href={`/buyCars/${car.slug}`} className="w-full sm:w-1/2">
            <button
              className="w-full h-10 lg:h-12  border-2 border-gray-200 rounded-lg py-2
              text-gray-700 transition-all hover:bg-gray-100 duration-200 active:scale-95 cursor-pointer"
            >
              Enquire
            </button>
          </Link>

          <GeneralButton className="w-full sm:w-1/2 " onClick={handleReserve}>
            Reserve
          </GeneralButton>
        </div>
      </div>
    </div>
  );
}

export default memo(CarCard);
