"use client";
import React from "react";

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  color?: string; 
}

const InfoCard: React.FC<InfoCardProps> = ({
  icon,
  title,
  subtitle,
  color = "#0f6f7c",
}) => {
 
  const lightBg = `${color}15`;

  return (
    <div className="p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ backgroundColor: lightBg, color }}
      >
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-[#21282C] mb-1">
        {title}
      </h3>
      <p className="text-sm text-gray-500 leading-5">
        {subtitle}
      </p>
    </div>
  );
};

export default InfoCard;
