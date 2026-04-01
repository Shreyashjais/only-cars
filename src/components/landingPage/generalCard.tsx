"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps {
  text: string;
  href: string;
}

interface GeneralCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  visible: boolean;
  index: number;
  color?: string;
  center?: boolean;
  button?: ButtonProps;
}

export default function GeneralCard({
  icon,
  title,
  description,
  visible,
  index,
  color = "#0f6f7c",
  center = false,
  button,
}: GeneralCardProps) {
  const lightBg = `${color}15`;

  return (
    <div
      style={{ transitionDelay: `${index * 120}ms` }}
      className={`p-6 rounded-xl flex flex-col bg-white shadow-sm hover:shadow-md
      transition-all duration-700 ease-out
      ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
      ${center ? "items-center text-center" : ""}`}
    >
      <div
        className={`flex items-center justify-center mb-4
        ${center ? "w-16 h-16 rounded-full text-2xl mb-5" : "w-12 h-12 rounded-xl"}`}
        style={{ backgroundColor: lightBg, color }}
      >
        {icon}
      </div>

      <h3 className="text-lg font-semibold text-[#21282C] mb-2">
        {title}
      </h3>

      <p className="text-sm text-gray-500 leading-5 mb-4">
        {description}
      </p>

      {button && (
        <div className="mt-auto w-full">
          <Link href={button.href}>
            <button className="bg-[#0051AD] w-full h-10 cursor-pointer text-white font-semibold px-4 rounded-xl transition active:scale-95">
              {button.text}
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}