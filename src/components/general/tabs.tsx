"use client";
import React from "react";

interface Tab {
  key: string;
  label: string;
}

interface CustomTabsProps {
  tabs: Tab[];
  activeTab: string |undefined;
  onTabChange: (key: string) => void;
}

const CustomTabs: React.FC<CustomTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="flex flex-wrap gap-2 w-full justify-center ">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;

        return (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className="lg:px-4 px-2 lg:py-2 py-1.5 rounded-lg text-sm lg:text-md cursor-pointer"
            style={{
              backgroundColor: isActive ? "#f2f0ed" : "transparent",
              color: "#21282c",
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

export default CustomTabs;
