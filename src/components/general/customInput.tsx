"use client";

import React from "react";
import { FiSearch } from "react-icons/fi";

interface CustomInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  showSearchIcon?: boolean;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  placeholder,
  error,
  showSearchIcon = false,
  className,
  ...props
}) => {
  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-xs md:text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <div className="relative w-full">
        {showSearchIcon && (
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
        )}

        <input
          placeholder={placeholder}
          {...props}
          className={`
            w-full rounded-xl border border-gray-300 px-3 py-2 h-10 lg:h-12 outline-none
            transition-all duration-200 text-sm md:text-base
            placeholder:text-xs md:placeholder:text-sm
            focus:border-[#0051AD]
            ${showSearchIcon ? "pl-9 lg:pl-10" : ""}
            ${error ? "border-red-500 focus:border-red-500" : ""}
            ${className ?? ""}
          `}
        />
      </div>

      {error && (
        <p className="text-red-500 text-xs mt-1">
          {error}
        </p>
      )}
    </div>
  );
};

export default CustomInput;