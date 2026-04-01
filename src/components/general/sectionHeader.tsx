"use client";
import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  alignLeft?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  alignLeft = false,
}) => {
  return (
    <div
      className={`flex flex-col my-5 justify-between px-3 ${
        alignLeft ? "items-start text-left" : "items-center text-center"
      }`}
    >
      <div className="relative w-full max-w-3xl">
        <div className="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#21282C]">
          {title}
        </div>
      </div>

      {subtitle && (
        <div className="pt-4 text-sm sm:text-base md:text-lg text-gray-500">
          {subtitle}
        </div>
      )}
    </div>
  );
};

export default SectionHeader;
