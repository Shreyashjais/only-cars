import { IoLocationOutline, IoShieldHalfOutline } from "react-icons/io5";
import { FaArrowRotateLeft } from "react-icons/fa6";
import { LiaCertificateSolid } from "react-icons/lia";

interface CarPriceCardProps {
  car: {
    title: string;
    location: string;
    price: {
      display: string;
      negotiable: boolean;
      emiStartsAt: string;
      reserveAmount: number;
    };
    actions: {
      bookTestDrive: boolean;
    };
    highlights: string[];
  };
}

export default function CarPriceCard({ car }: CarPriceCardProps) {
  return (
    <div className=" flex flex-col gap-3">
      <div className="text-3xl font-semibold text-gray-900">
        {car.title}
      </div>

      <div className="flex gap-1 items-center text-lg text-gray-500">
        <IoLocationOutline className="text-base" />
        {car.location}
      </div>

      <div className="flex gap-3 items-center">
        <span className="text-3xl font-bold text-[#1D4ED8]">
          {car.price.display}
        </span>

        {car.price.negotiable && (
          <button className="text-xs px-3 py-1 rounded-md bg-yellow-100 text-yellow-700 font-medium">
            Price Negotiable
          </button>
        )}
      </div>

      <div className="text-sm text-gray-500">
        EMI starts at{" "}
        <span className="font-medium">
          {car.price.emiStartsAt}
        </span>
      </div>

      <button className="w-full bg-[#1D4ED8] cursor-pointer active:scale-95 transition-all duration-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
        Reserve for ₹{car.price.reserveAmount}
      </button>

      <div className="text-xs text-gray-500 text-center">
        Fully refundable for 7 days
      </div>

      {car.actions.bookTestDrive && (
        <button className="w-full border border-gray-300 py-3 active:scale-95 transition-all duration-500 rounded-lg font-medium text-gray-800 hover:bg-gray-50 cursor-pointer">
          Book a Test Drive
        </button>
      )}

      <div className="flex justify-between mt-4 text-center">
        <div className="flex flex-col items-center gap-2 text-xs text-gray-600">
          <IoShieldHalfOutline className="text-blue-600 text-xl" />
          <div>{car.highlights[0]}</div>
        </div>

        <div className="flex flex-col items-center gap-2 text-xs text-gray-600">
          <FaArrowRotateLeft className="text-blue-600 text-xl" />
          <div>{car.highlights[1]}</div>
        </div>

        <div className="flex flex-col items-center gap-2 text-xs text-gray-600">
          <LiaCertificateSolid className="text-blue-600 text-xl" />
          <div>{car.highlights[2]}</div>
        </div>
      </div>
    </div>
  );
}
