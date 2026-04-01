"use client";

import { FaMapMarkerAlt, FaCalendarAlt, FaClock } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useInspectionStore } from "@/store/inspectionStore";

import type {
  InspectionLocation,
  InspectionTimeSlot,
} from "@/store/inspectionStore";

const locations: {
  id: InspectionLocation;
  title: string;
  subtitle: string;
}[] = [
  {
    id: "sydneyCBD",
    title: "Sydney CBD",
    subtitle: "123 George St, Sydney NSW 2000",
  },
  {
    id: "melbourneCentral",
    title: "Melbourne Central",
    subtitle: "456 Collins St, Melbourne VIC 3000",
  },
  {
    id: "brisbaneSouth",
    title: "Brisbane South",
    subtitle: "789 Queen St, Brisbane QLD 4000",
  },
  {
    id: "mobileInspection",
    title: "Mobile Inspection",
    subtitle: "We come to you — anywhere in metro areas",
  },
];

const timeSlots: InspectionTimeSlot[] = [
  "9:00 AM",
  "10:30 AM",
  "12:00 PM",
  "1:30 PM",
];

function SecondForm() {
  const { formData, updateField } = useInspectionStore();

  const { location, preferredDate, timeSlot } = formData;
  const selectedDate = preferredDate ? new Date(preferredDate) : null;

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-2 rounded-full">
          <FaMapMarkerAlt size={24} />
        </div>

        <div>
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Location & Schedule
          </div>

          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Choose where and when you&apos;d like the inspection
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-sm md:text-base font-medium text-[#1F232E]">
          Select Location
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {locations.map((item) => {
            const isActive = location === item.id;

            return (
              <div
                key={item.id}
                onClick={() => updateField("location", item.id)}
                className={`flex cursor-pointer justify-between items-center p-4 border-2 rounded-xl transition
                  ${
                    isActive
                      ? "border-[#0051AD] bg-[#F5F9FF]"
                      : "border-gray-200 bg-white"
                  }
                `}
              >
                <div>
                  <div className="font-medium text-[#1F232E]">{item.title}</div>

                  <div className="text-sm text-gray-500">{item.subtitle}</div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border flex items-center justify-center
                    ${isActive ? "border-[#0051AD]" : "border-gray-300"}
                  `}
                >
                  <div
                    className={`w-3 h-3 rounded-full transition
                      ${isActive ? "bg-[#0051AD]" : "bg-transparent"}
                    `}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E] flex items-center gap-2">
            <FaCalendarAlt className="text-[#0051AD]" />
            Preferred Date
          </span>

          <DatePicker
            selected={selectedDate}
            onChange={(date: Date | null) => {
              if (date) {
                updateField("preferredDate", date.toISOString());
              }
            }}
            minDate={new Date()}
            placeholderText="Select a date"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-[#0051AD]"
          />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E] flex items-center gap-2">
            <FaClock className="text-[#0051AD]" />
            Time Slot
          </span>

          <div className="grid grid-cols-3 gap-3">
            {timeSlots.map((slot) => {
              const isActive = timeSlot === slot;
              const isDisabled = !preferredDate;

              return (
                <div
                  key={slot}
                  onClick={() => {
                    if (!isDisabled) updateField("timeSlot", slot);
                  }}
                  className={` border rounded-xl py-3 text-center text-sm transition
        ${
          isDisabled
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : isActive
            ? "border-[#0051AD] bg-[#F5F9FF] text-[#0051AD] cursor-pointer"
            : "border-gray-200 text-gray-600 cursor-pointer"
        }
      `}
                >
                  {slot}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SecondForm;
