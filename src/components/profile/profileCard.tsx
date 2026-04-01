"use client";

import Image from "next/image";
import Link from "next/link";
import { FaPhoneAlt, FaRegCalendarAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa6";

const profileData = {
  name: "Shreyash Jaiswal",
  role: "Car Seller",
  cover: "/assets/banner.jpg",
  email: "shreyashjais09@gmail.com",
  phone: "8957348010",
};

function ProfileCard() {
  return (
    <div className="w-full bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
      <div className="relative w-full h-[180px] lg:h-[360px]">
        <Image
          src="/assets/cover.png"
          alt="cover"
          fill
          className="object-cover"
        />
      </div>
      <div className="relative px-4 sm:px-6 pb-4 sm:pb-5">
        <div className="absolute -top-22 lg:-top-25  lg:left-10 left-4 rounded-full">
          <div className="w-20 h-20  rounded-full flex items-center justify-center shadow-sm">
            <Image
              src="/assets/profile.png"
              alt="cover"
              fill
              className="object-cover rounded-full"
            />
          </div>
        </div>
        <div className="flex flex-col lg:flex-row lg:justify-between mt-12 sm:mt-14 gap-3">
          <div className="bg-white rounded-xl p-4 lg:p-6 flex flex-col gap-3 w-full max-w-md">
            <div className="flex items-center gap-3">
              <h3 className="text-lg lg:text-2xl font-semibold text-gray-800">
                {profileData.name}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-100 text-[#0051ad]">
                <FaEnvelope size={14} />
              </div>
              <p className="text-sm text-gray-600 break-all">
                {profileData.email}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-100 text-[#0051ad]">
                <FaPhoneAlt size={14} />
              </div>
              <p className="text-sm text-gray-600">{profileData.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/inspection">
              <button
                className="w-9 h-9 rounded-full bg-blue-100 text-[#0051ad] flex items-center justify-center
             transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <FaRegCalendarAlt size={16} />
              </button>
            </Link>
            <Link href="/sellYourCar">
              <button className="px-4 py-1.5 text-sm cursor-pointer font-medium rounded-lg bg-[#0051ad] text-white transition-all duration-200 active:scale-95">
                List Car
              </button>
            </Link>
            <Link href="/finance">
              <button className="px-4 py-1.5 text-sm font-medium cursor-pointer rounded-lg border-2 border-[#0051ad] text-[#0051ad] transition duration-200 active:scale-95">
                Finance
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
