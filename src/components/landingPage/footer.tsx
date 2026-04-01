"use client";
import { FaCarAlt } from "react-icons/fa";
import { contactInfo, footerLinks, socialIcons } from "@/utils/constant";
import Link from "next/link";
import { FaHeart } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#232527] text-gray-300 py-10 px-6 md:px-12 lg:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link href="/">
            <button className="flex items-center gap-2 mb-3 cursor-pointer">
              <FaCarAlt className="text-white text-2xl" />
              <span className="font-semibold text-lg text-white">OnlyCars</span>
            </button>
          </Link>

          <p className="text-sm leading-relaxed mb-4">
            India&#39;s most trusted marketplace for buying and selling
            certified used cars. Quality assured, hassle-free experience.
          </p>

          <div className="space-y-2 text-sm">
            {contactInfo.map(({ icon: Icon, text }, index) => (
              <p key={index} className="flex items-center gap-2">
                <Icon />
                {text}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-4 mt-5">
            <div className="flex gap-3">
              {socialIcons.map((item, index) => (
                <button
                  key={index}
                  className="w-10 h-10 cursor-pointer rounded-full bg-white text-black flex items-center justify-center text-lg hover:opacity-80 transition"
                >
                  {item.icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {footerLinks.map((section, index) => (
          <div key={index}>
            <h3 className="text-white font-semibold mb-3">{section.title}</h3>

            <ul className="space-y-2 text-sm">
              {section.links.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="hover:text-white cursor-pointer transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="my-8 border-t border-gray-600"></div>

      <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>© 2025 OnlyCars. All rights reserved.</p>
        <p className="mt-2 md:mt-0 flex items-center gap-1">
          Made with{" "}
          <span className="text-red-500">
            <FaHeart />
          </span>
          in India
        </p>
      </div>
    </footer>
  );
}
