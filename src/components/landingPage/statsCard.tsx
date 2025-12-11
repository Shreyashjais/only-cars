"use client";
import { FaCarSide, FaSmile, FaUserTie } from "react-icons/fa";
import { FaCertificate } from "react-icons/fa6";

const statsData = [
  {
    icon: <FaCarSide size={32} className="text-orange-500" />,
    count: "1724",
    label: "Projects Completed",
  },
  {
    icon: <FaSmile size={32} className="text-orange-500" />,
    count: "3685",
    label: "Satisfied Customers",
  },
  {
    icon: <FaUserTie size={32} className="text-orange-500" />,
    count: "295+",
    label: "Experts Reviews",
  },
  {
    icon: <FaCertificate size={32} className="text-orange-500" />,
    count: "7",
    label: "Certification Hold",
  },
];

export default function StatsCard() {
  return (
    <div
      className="relative mt-10 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/assets/statsCar.jpg')" }}
    >
    
      <div className="absolute inset-0 bg-black/80" />

     
      <div className="relative max-w-6xl mx-auto p-12">
        <div className=" p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
            {statsData.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center text-center py-4  last:border-none "
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="text-white text-4xl font-bold">
                    {item.count}
                  </span>
                </div>
                <p className="mt-2 text-white text-lg px-4 py-2 bg-[#333333]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
