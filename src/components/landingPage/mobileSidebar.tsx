"use client";

import Link from "next/link";
import { Drawer } from "antd";
import { FaCarSide } from "react-icons/fa";
import { HiUserCircle } from "react-icons/hi2";
import { IoCloseOutline, IoHeartOutline } from "react-icons/io5";
import LocationPill from "../location/locationButton";
import { menuLinks } from "@/utils/constant";
import GeneralButton from "../general/generalButton";
import useAuthStore from "@/store/authStore";

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

export default function MobileSidebar({
  open,
  onClose,
  pathname,
}: MobileSidebarProps) {
  const { user, logout, hasHydrated } = useAuthStore();

  const isActive = (path: string) => pathname === path;

  const linkClassForMobile = (path: string) =>
    `w-full text-left px-4 py-2 rounded-lg text-sm transition cursor-pointer
     ${
       isActive(path)
         ? "text-[#0284c7] font-semibold"
         : "text-gray-500 hover:text-[#0284c7] hover:bg-blue-50"
     }`;

  if (!hasHydrated) return null;

  return (
    <Drawer
      placement="left"
      open={open}
      closable={false}
      onClose={onClose}
      title={
        <div className="flex justify-between items-center">
          <Link href="/">
            <button
              className="flex items-center gap-2 cursor-pointer"
              onClick={onClose}
            >
              <div className="bg-[#0284c7] p-2 rounded-lg">
                <FaCarSide className="text-white text-xl" />
              </div>
              <h2 className="text-2xl font-bold">
                <span className="text-black">Only</span>
                <span className="text-[#0284c7]">Cars</span>
              </h2>
            </button>
          </Link>

          <div className="border-2 border-gray-300 p-1 rounded-lg transition-all duration-200 active:scale-95">
            <IoCloseOutline
              className="cursor-pointer text-xl text-gray-400 "
              onClick={onClose}
            />
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-3 font-medium text-gray-700 h-full relative">
        {user && (
          <div className="flex justify-between gap-3 bg-white rounded-lg mb-4">
            <div className="flex gap-2">
              <HiUserCircle className="text-gray-500" size={45} />

              <div className="flex flex-col leading-tight">
                <span className="font-medium text-gray-800 text-lg">
                  {user.name}
                </span>
                <button className="text-sm text-[#0284c7] cursor-pointer">
                  View your profile
                </button>
              </div>
            </div>

            <div className="w-fit ml-3">
              <LocationPill />
            </div>
          </div>
        )}

        {menuLinks.map(({ label, href, icon: Icon }) => (
          <Link key={href} href={href}>
            <button
              onClick={onClose}
              className={`${linkClassForMobile(href)} flex items-center gap-3`}
            >
              <Icon size={22} />
              <span>{label}</span>
            </button>
          </Link>
        ))}
        <Link href="/wishlist">
          <button
            onClick={onClose}
            className={`${linkClassForMobile(
              "/wishlist"
            )} flex items-center gap-3`}
          >
            <IoHeartOutline size={22} />
            <span>Wishlist</span>
          </button>
        </Link>
        {!user && (
          <div className="flex flex-col gap-4 text-center mb-4 absolute bottom-4 w-full">
            <div className="text-gray-700 text-sm">
              Log in to find your{" "}
              <span className="font-semibold text-gray-900">perfect car</span>
            </div>

            <Link href="/login" className="w-full">
              {" "}
              <GeneralButton className="w-full" onClick={onClose}>
                Login
              </GeneralButton>
            </Link>
            <Link href="/signUp">
              {" "}
              <button
                onClick={onClose}
                className="w-full px-8 lg:h-12 h-10 cursor-pointer border border-[#0051AD] text-[#0051AD] rounded-lg font-semibold transition-all duration-200 active:scale-95 tracking-wide"
              >
                Sign Up
              </button>
            </Link>
          </div>
        )}

        {user && (
          <button
            onClick={() => {
              logout();
              onClose();
            }}
            className="px-8 lg:h-12 h-10 border-2 absolute w-full bottom-4 border-[#0051AD] text-[#0051AD] cursor-pointer rounded-lg font-semibold hover:shadow-md transition-all duration-200 active:scale-95 tracking-wide"
          >
            Logout
          </button>
        )}
      </div>
    </Drawer>
  );
}
