"use client";
import React from "react";

interface SmallHeaderProps {
  title: string;
  color?: string;
}

const SmallHeader: React.FC<SmallHeaderProps> = ({ title, color = "#000000" }) => {
  return (
    <div className="flex items-center gap-3 w-full justify-center py-2">
      <div
        className="h-[2px] w-full max-w-[40px] rounded-full"
        style={{
          background: `linear-gradient(to left, ${color}, rgba(0,0,0,0))`,
        }}
      />

      <span
        className="text-lg sm:text-xl md:text-2xl font-extrabold"
        style={{ color }}
      >
        {title}
      </span>

      <div
        className="h-[2px] w-full max-w-[40px] rounded-full"
        style={{
          background: `linear-gradient(to right, ${color}, rgba(0,0,0,0))`,
        }}
      />
    </div>
  );
};

export default SmallHeader;
