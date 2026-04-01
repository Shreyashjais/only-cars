"use client";

import { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa";

type Item = {
  key: string;
  label: string;
};

interface CustomDropdownProps {
  items: Item[];
  label: string | number;
  onSelect?: (key: string) => void;
  selectedKey?: string;
  disabled?: boolean;
}

export default function CustomDropdown({
  items,
  label,
  onSelect,
  selectedKey,
  disabled,
}: CustomDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => {
          if (disabled) return;
          setOpen((v) => !v);
        }}
        className={`w-full h-10 lg:h-12 px-3 rounded-xl border
          border-gray-300
          bg-white text-left flex items-center justify-between
          transition outline-none
          ${
            disabled
              ? "opacity-50 cursor-not-allowed"
              : "hover:border-[#0051AD] focus:border-[#0051AD] cursor-pointer"
          }`}
      >
        <span className="text-sm md:text-base text-gray-700 truncate">
          {label}
        </span>

        <FaChevronDown
          className={`text-xs md:text-sm text-gray-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`absolute z-50 mt-2 w-full max-h-64 overflow-y-auto
  rounded-xl border border-gray-200 bg-white shadow-lg
  transition-all duration-200 ease-out
  ${
    open && !disabled
      ? "opacity-100 translate-y-0 pointer-events-auto"
      : "opacity-0 -translate-y-2 pointer-events-none"
  }`}
      >
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              onSelect?.(item.key);
              setOpen(false);
            }}
            className={`w-full px-4 py-2 text-left text-sm transition cursor-pointer
            ${
              selectedKey === item.key
                ? "bg-[#E6F0FF] text-[#0051AD] font-medium"
                : "hover:bg-[#F5F9FF]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
