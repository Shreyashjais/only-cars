import { carCardData } from "@/utils/constant";
import Image from "next/image";
import { BsFuelPump } from "react-icons/bs";
import { GiGearStick } from "react-icons/gi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { PiSpeedometer } from "react-icons/pi";
import GeneralButton from "../general/generalButton";
import Link from "next/link";

const handleSearch = () => {
  console.log("ok");
};

function BuyCarCardsContainer() {
  return (
    <div className="w-full grid auto-rows-fr gap-x-4 gap-y-8 md:gap-y-7 lg:gap-y-20 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {carCardData.map((car) => (
        <div
          key={car.id}
          className="flex flex-col duration-200 h-full rounded-xl shadow-sm bg-white overflow-hidden hover:shadow-md transition"
        >
          <div className="relative">
            <Image
              src={car.image}
              alt={car.title}
              width={500}
              height={300}
              loading="lazy"
              className="w-full h-48 object-cover"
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

            <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-md text-sm font-semibold shadow">
              ⭐ {car.rating}
            </div>
          </div>

          <div className="p-4 flex flex-col flex-1">
            <h3 className="font-semibold text-lg">{car.title}</h3>

            <p className="text-[#0051ad] font-bold text-xl mt-1">
              ₹{car.price}
              <span className="text-gray-500 text-sm font-normal ml-3">
                EMI from ₹{car.emi}
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-600 text-sm mt-3">
              <div className="flex items-center gap-1 whitespace-nowrap">
                <PiSpeedometer />
                {car.kms}
              </div>
              <div className="flex items-center gap-1 whitespace-nowrap">
                <BsFuelPump />
                {car.fuel}
              </div>
              <div className="flex items-center gap-1 whitespace-nowrap">
                <GiGearStick />
                {car.transmission}
              </div>
              <span className="whitespace-nowrap">{car.year}</span>
            </div>

            <div className="flex items-center gap-1 text-gray-600 text-sm mt-3">
              <HiOutlineLocationMarker />
              {car.location}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-auto pt-4">
              <Link href={`/buyCars/${car.slug}`} className="w-full sm:w-1/2">
                <button className=" cursor-pointer w-full border-2 border-gray-200 rounded-lg py-2 text-gray-700 transition active:scale-95 hover:bg-gray-100">
                  Enquire
                </button>
              </Link>

              <GeneralButton
                className="w-full sm:w-1/2 h-10"
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleSearch();
                }}
              >
                Reserve
              </GeneralButton>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BuyCarCardsContainer;
