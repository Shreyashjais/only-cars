"use client";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLocationDot,
} from "react-icons/fa6";
import { MdEmail, MdPhone } from "react-icons/md";
import { FaCarAlt } from "react-icons/fa";

const footerLinks = [
  {
    title: "Quick Links",
    links: ["Buy Cars", "Sell Car", "Inspection", "Finance", "About Us"],
  },
  {
    title: "Support",
    links: [
      "Help Center",
      "Contact Us",
      "FAQs",
      "Track Order",
      "Returns Policy",
    ],
  },
  {
    title: "Legal",
    links: [
      "Privacy Policy",
      "Terms of Service",
      "Refund Policy",
      "Cookie Policy",
      "Disclaimer",
    ],
  },
];

const socialIcons = [
  { icon: <FaFacebookF />, url: "#" },
  { icon: <FaTwitter />, url: "#" },
  { icon: <FaInstagram />, url: "#" },
  { icon: <FaYoutube />, url: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#232527] text-gray-300 py-10 px-6 md:px-12 lg:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
     
        <div>
          <div className="flex items-center gap-2 mb-3">
            <FaCarAlt className="text-white text-2xl" />
            <span className="font-semibold text-lg text-white">OnlyCars</span>
          </div>

          <p className="text-sm leading-relaxed mb-4">
            India&#39;s most trusted marketplace for buying and selling
            certified used cars. Quality assured, hassle-free experience.
          </p>

          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2">
              <MdPhone /> 1800-XXX-XXXX (Toll Free)
            </p>
            <p className="flex items-center gap-2">
              <MdEmail /> support@onlycars.com
            </p>
            <p className="flex items-center gap-2">
              <FaLocationDot /> 15+ Cities across India
            </p>
          </div>

          <div className="flex gap-4 mt-5">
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

       
        {footerLinks.map((section, index) => (
          <div key={index}>
            <h3 className="text-white font-semibold mb-3">{section.title}</h3>
            <ul className="space-y-2 text-sm">
              {section.links.map((link, idx) => (
                <li
                  key={idx}
                  className="hover:text-white cursor-pointer transition"
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

   
      <div className="my-8 border-t border-gray-600"></div>

 
      <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>© 2024 OnlyCars. All rights reserved.</p>
        <p className="mt-2 md:mt-0">
          Made with <span className="text-red-500">❤</span> in India
        </p>
      </div>
    </footer>
  );
}
