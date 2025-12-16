"use client";

import { useState } from "react";
import { Drawer } from "antd";
import { FaCarSide, FaHeart, FaBars } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdKeyboardArrowDown } from "react-icons/md";
import { HiUser } from "react-icons/hi2";
import { IoCloseOutline } from "react-icons/io5";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const linkClass = (path: string) =>
    `transition cursor-pointer ${
      isActive(path)
        ? "text-[#0284c7] font-semibold"
        : "text-gray-700 hover:text-[#0284c7]"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 xl:px-0 flex items-center justify-between h-20">
        <div className="flex items-center gap-6">
          <Link href="/">
            <button className="flex items-center gap-2 cursor-pointer">
              <div className="bg-[#0284c7] p-2 rounded-lg">
                <FaCarSide className="text-white text-xl"/>
              </div>
              <h2 className="text-2xl font-bold">
                Only<span className="text-[#0284c7]">Cars</span>
              </h2>
            </button>
          </Link>

          <div className="hidden xl:flex items-center gap-2 bg-[#F1F5F9] px-4 py-2 rounded-full text-sm cursor-pointer">
            <FaLocationDot className="text-[#0284c7]" />
            <span>New Delhi</span>
            <MdKeyboardArrowDown className="text-gray-600" />
          </div>
        </div>

        <div className="hidden xl:flex items-center gap-8 font-medium text-gray-700">
          <Link href="/buyCars">
            <button className={linkClass("/buyCars")}>Buy Cars</button>
          </Link>
          <Link href="/sellYourCar">
            <button className={linkClass("/sellYourCar")}>Sell Your Car</button>
          </Link>
          <Link href="/howItWorks">
            <button className={linkClass("/howItWorks")}>How It Works</button>
          </Link>
        </div>

        <div className="hidden xl:flex items-center gap-5 text-gray-700">
          <FaHeart className="cursor-pointer text-lg hover:text-[#0284c7] transition" />
          <HiUser className="cursor-pointer text-xl hover:text-[#0284c7] transition" />
          <button className="font-medium hover:text-[#0284c7] cursor-pointer transition">
            Login / Signup
          </button>
        </div>

        <button className="xl:hidden text-xl cursor-pointer" onClick={() => setMenuOpen(true)}>
          <FaBars />
        </button>
      </div>

      <Drawer
        title={
          <div className="flex justify-between">
            <div className="flex items-center gap-2 cursor-pointer">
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
          <Link href="buyCars">
            <button
              onClick={() => setMenuOpen(false)}
              className={linkClass("/buyCars")}
            >
              Buy Car
            </button>
          </Link>
          <Link href="sellYourCar">
            <button
              onClick={() => setMenuOpen(false)}
              className={linkClass("/sellYourCar")}
            >
              Sell Car
            </button>
          </Link>
          <Link href="/howItWorks">
            <button
              onClick={() => setMenuOpen(false)}
              className={linkClass("/howItWorks")}
            >
              How It Works
            </button>
          </Link>

          <div className="flex items-center gap-3 mt-2 cursor-pointer">
            <HiUser />
            <button className=" cursor-pointer font-medium">
              Login / Signup
            </button>
          </div>
        </div>
      </Drawer>
    </nav>
  );
}
