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
}

export default function CustomDropdown({
  items,
  label,
  onSelect,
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
        onClick={() => setOpen((v) => !v)}
        className="w-full h-10 lg:h-12 px-3 rounded-xl border border-gray-300
        bg-white text-left flex items-center justify-between
        hover:border-[#0051AD] focus:border-[#0051AD] cursor-pointer
        transition outline-none"
      >
        <span className="text-sm md:text-base text-gray-700 truncate">
          {label}
        </span>
        <FaChevronDown
          className={`text-xs md:text-sm text-gray-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div
          className="absolute z-50 mt-2 w-full max-h-64 overflow-auto
          rounded-xl border border-gray-200 bg-white shadow-lg"
        >
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onSelect?.(item.key);
                setOpen(false);
              }}
              className="w-full px-4 py-2 text-left text-sm
              hover:bg-[#F5F9FF] transition cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
