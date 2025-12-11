"use client";

import { useState } from "react";
import { Drawer } from "antd";
import { FaCarSide, FaHeart, FaBars } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdKeyboardArrowDown } from "react-icons/md";
import { HiUser } from "react-icons/hi2";
import { IoCloseOutline } from "react-icons/io5";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 lg:px-0 flex items-center justify-between h-20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="bg-[#0284c7] p-2 rounded-lg">
              <FaCarSide className="text-white text-xl" />
            </div>
            <h2 className="text-2xl font-bold">
              Only<span className="text-[#0284c7]">Cars</span>
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-2 bg-[#F1F5F9] px-4 py-2 rounded-full text-sm cursor-pointer">
            <FaLocationDot className="text-[#0284c7]" />
            <span>New Delhi</span>
            <MdKeyboardArrowDown className="text-gray-600" />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <button className="hover:text-[#0284c7] transition">Buy Cars</button>
          <button className="hover:text-[#0284c7] transition">Sell Your Car</button>
          <button className="hover:text-[#0284c7] transition">How It Works</button>
        </div>

        <div className="hidden md:flex items-center gap-5 text-gray-700">
          <FaHeart className="cursor-pointer text-lg hover:text-[#0284c7] transition" />
          <HiUser className="cursor-pointer text-xl hover:text-[#0284c7] transition" />
          <button className="font-medium hover:text-[#0284c7] transition">
            Login / Signup
          </button>
        </div>

        <button className="md:hidden text-xl" onClick={() => setMenuOpen(true)}>
          <FaBars />
        </button>
      </div>

      <Drawer
        title={
          <div className="flex justify-between">
            {" "}
            <div className="flex items-center gap-2">
              <FaLocationDot className="text-[#0284c7]" />
              <span>New Delhi</span>
              <MdKeyboardArrowDown />
            </div>
            <IoCloseOutline
              className="cursor-pointer text-xl "
              onClick={() => setMenuOpen(false)}
            />
          </div>
        }
        placement="left"
        open={menuOpen}
        closable={false}
        onClose={() => setMenuOpen(false)}
      >
        <div className="flex flex-col gap-5 font-medium text-gray-700 text-lg mt-5">
          <button className="text-left hover:text-[#0284c7]">Buy Car</button>
          <button className="text-left hover:text-[#0284c7]">Sell Car</button>
          <button className="text-left hover:text-[#0284c7]">Wishlist</button>

          <div className="flex items-center gap-3 mt-2">
            {/* <FaHeart /> */}
            <HiUser />
            <span className="font-medium">Login / Signup</span>
          </div>
        </div>
      </Drawer>
    </nav>
  );
}
