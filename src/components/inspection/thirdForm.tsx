"use client";

import { FaCreditCard } from "react-icons/fa";
import { useInspectionStore } from "@/store/inspectionStore";

const locationLabels = {
  sydneyCBD: "Sydney CBD",
  melbourneCentral: "Melbourne Central",
  brisbaneSouth: "Brisbane South",
  mobileInspection: "Mobile Inspection",
};

const planPrices = {
  essential: 149,
  premium: 249,
  dealer: 399,
};

function ThirdForm() {
  const { formData } = useInspectionStore();

  const {
    plan,
    make,
    model,
    location,
    preferredDate,
    timeSlot,
  } = formData;

  const vehicle = `${make} ${model}`;

  const total = plan ? planPrices[plan] : 0;

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-2 rounded-full">
          <FaCreditCard size={24} />
        </div>

        <div>
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Payment Details
          </div>

          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Secure payment to confirm your booking
          </div>
        </div>
      </div>
      <div className="border border-gray-200 rounded-xl p-6 bg-[#F9FBFF]">
        <div className="font-semibold text-[#1F232E] mb-4">
          Order Summary
        </div>

        <div className="flex justify-between text-gray-600 py-2">
          <span className="capitalize">{plan} Inspection</span>
          <span>${total}</span>
        </div>

        <div className="flex justify-between text-gray-600 py-2">
          <span>Vehicle</span>
          <span>{vehicle || "-"}</span>
        </div>

        <div className="flex justify-between text-gray-600 py-2">
          <span>Location</span>
          <span>
            {location ? locationLabels[location] : "-"}
          </span>
        </div>

        <div className="flex justify-between text-gray-600 py-2">
          <span>Date & Time</span>
          <span>
            {preferredDate && timeSlot
              ? `${preferredDate} at ${timeSlot}`
              : "-"}
          </span>
        </div>

        <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between font-semibold">
          <span>Total</span>

          <span className="text-[#0051AD] text-lg">
            ${total}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ThirdForm;