"use client";

import React from "react";
import { FiSearch } from "react-icons/fi";

interface CustomInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "value"
  > {
  label?: string;
  value: string | number | null;
  placeholder?: string;
  showSearchIcon?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}


const CustomInput: React.FC<CustomInputProps> = ({
  label,
  value,
  placeholder,
  showSearchIcon = false,
  onChange,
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
          value={value ?? ""}
          placeholder={placeholder}
          onChange={onChange}
          {...props}
          className={`
            w-full rounded-xl border border-gray-300 px-3 py-2 h-10 lg:h-12 outline-none
            transition-all duration-200 text-sm md:text-base
            placeholder:text-xs md:placeholder:text-sm
            focus:border-[#0051AD] focus:border
            ${showSearchIcon ? "pl-9 lg:pl-10" : ""}
          `}
        />
      </div>
    </div>
  );
};

export default CustomInput;
