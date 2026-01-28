"use client";

import { Dropdown, Space } from "antd";
import type { MenuProps, DropdownProps } from "antd";
import React from "react";
import { FaChevronDown } from "react-icons/fa";

interface CustomDropdownProps {
  items: MenuProps["items"];
  label: string | React.ReactNode;
  placement?: DropdownProps["placement"];
  trigger?: DropdownProps["trigger"];
  overlayClassName?: string;
  onSelect?: MenuProps["onClick"]; 
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  items,
  label,
  placement = "bottomLeft",
  trigger = ["click"],
  overlayClassName,
  onSelect,
}) => {
  return (
    <Dropdown
      menu={{
        items,
        onClick: onSelect, 
      }}
      placement={placement}
      trigger={trigger}
      overlayClassName={overlayClassName}
      className="w-full"
    >
      <button
        type="button"
        className="w-full rounded-xl border border-gray-300 px-3 py-2 h-12 text-left
        outline-none transition-all duration-200 bg-white cursor-pointer
        text-sm md:text-base
        focus:border-[#0051AD] hover:border-[#0051AD]"
      >
        <Space className="flex justify-between w-full">
          <span className="text-sm md:text-base text-gray-700">
            {label}
          </span>
          <FaChevronDown className="text-xs md:text-sm text-gray-400" />
        </Space>
      </button>
    </Dropdown>
  );
};

export default CustomDropdown;
