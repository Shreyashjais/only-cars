import { IoLocationOutline } from "react-icons/io5";
import { CarPriceCardProps } from "@/utils/interface";
import { highlightsConfig } from "@/utils/constant";

export default function CarPriceCard({ car }: CarPriceCardProps) {
  return (
    <div className=" flex flex-col gap-3">
      <div className="text-xl lg:text-3xl font-semibold text-gray-900">{car.title}</div>

      <div className="flex gap-1 items-center text-sm lg:text-lg text-gray-500">
        <IoLocationOutline className="text-base" />
        {car.location}
      </div>

      <div className="flex gap-3 items-center">
        <span className="text-xl lg:text-3xl font-bold text-[#0051AD]">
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
        <span className="font-medium">{car.price.emiStartsAt}</span>
      </div>

      <button className="w-full bg-[#0051AD] cursor-pointer active:scale-95 transition-all duration-200 text-white py-3 rounded-xl font-semibold ">
        Reserve for ₹{car.price.reserveAmount}
      </button>

      <div className="text-xs text-gray-500 text-center">
        Fully refundable for 7 days
      </div>

      {car.actions.bookTestDrive && (
        <button className="w-full  bg-gray-100 py-3 font-semibold active:scale-95 transition-all duration-200 rounded-xl text-gray-800  cursor-pointer">
          Book a Test Drive
        </button>
      )}

      <div className="flex justify-between mt-4 text-center">
        {highlightsConfig.map(({ icon: Icon }, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2 text-xs text-gray-600"
          >
            <Icon className="text-blue-600 text-xl" />
            <div>{car.highlights[index]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
