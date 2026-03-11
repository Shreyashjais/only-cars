"use client";

import { useState } from "react";
import { FaCarSide, FaHeart, FaBars } from "react-icons/fa";
import { HiUser } from "react-icons/hi2";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useAuthStore from "@/store/authStore";
import { FaRegHeart } from "react-icons/fa6";
import { menuLinks } from "@/utils/constant";
import dynamic from "next/dynamic";
const MobileSidebar = dynamic(() => import("./mobileSidebar"), { ssr: false });
const LocationPill = dynamic(() => import("../location/locationButton"), {
  ssr: false,
});

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const { user } = useAuthStore();
  const isActive = (path: string) => pathname === path;

  const linkClass = (path: string) =>
    `
    relative cursor-pointer transition 
    after:content-[''] after:absolute after:left-0 after:-bottom-1
    after:h-[2px] after:w-0 after:bg-[#0284c7]
    after:transition-all after:duration-300 after:ease-out
    hover:after:w-full
    ${
      isActive(path)
        ? "text-[#0284c7] font-semibold"
        : "text-gray-500 hover:text-[#0284c7]"
    }
    `;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 xl:px-2 flex items-center justify-between h-20">
        <div className="flex items-center gap-6">
          <Link href="/">
            <button className="flex items-center gap-2 cursor-pointer">
              <div className="bg-[#0284c7] p-2 rounded-lg">
                <FaCarSide className="text-white text-xl" />
              </div>
              <h2 className="text-2xl font-bold">
                Only<span className="text-[#0284c7]">Cars</span>
              </h2>
            </button>
          </Link>

          <div className="hidden xl:flex">
            <LocationPill />
          </div>
        </div>

        <div className="hidden xl:flex items-center gap-8 font-medium text-gray-700">
          {menuLinks.map(({ label, href }) => (
            <Link key={href} href={href}>
              <button className={linkClass(href)}>{label}</button>
            </Link>
          ))}
        </div>

        <div className="hidden xl:flex items-center gap-5 text-gray-700">
          <Link href="/wishlist" className="group cursor-pointer">
            <FaRegHeart className="text-lg text-[#0284c7] group-hover:hidden transition" />

            <FaHeart className="text-lg text-[#0284c7] hidden group-hover:block transition" />
          </Link>
          {user && (
            <HiUser className="cursor-pointer text-xl hover:text-[#0284c7] transition" />
          )}

          {!user && (
            <>
              <Link href="/login">
                <button className="px-4 py-2 text-sm active:scale-95 duration-200 transition-all
                 bg-[#0051AD] text-white rounded-lg border-2 border-[#0051AD]  cursor-pointer font-medium hover:shadow-md">
                  Login
                </button>
              </Link>

              <Link href="/signUp">
                <button
                  className="px-4 py-2 text-sm active:scale-95 duration-200 transition-all
                 text-[#0051AD] bg-white border-2 border-[#0051AD] rounded-lg cursor-pointer font-medium hover:shadow-md"
                >
                  Sign Up
                </button>
              </Link>
            </>
          )}

          {user && (
            <>
              <HiUser className="cursor-pointer text-xl hover:text-[#0284c7] transition" />
              <span className="font-medium text-gray-800">{user.name}</span>
            </>
          )}
        </div>

        <button
          className="xl:hidden text-xl cursor-pointer"
          onClick={() => setMenuOpen(true)}
        >
          <FaBars />
        </button>
      </div>

      <MobileSidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />
    </nav>
  );
}
