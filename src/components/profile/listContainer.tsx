"use client";

import React, { useState } from "react";
import MyFinance from "./myFinance";
import MyListedCars from "./myListedCars";
import MyInspection from "./myInspection";
import CustomTabs from "../general/tabs";

const TABS = [
  {
    key: "finances",
    label: "Finances",
  },
  {
    key: "cars",
    label: "Listed Cars",
  },
  {
    key: "inspections",
    label: "Inspections",
  },
];

function ListContainer() {
  const [activeTab, setActiveTab] = useState("finances");

  const renderContent = () => {
    switch (activeTab) {
      case "finances":
        return <MyFinance />;
      case "cars":
        return <MyListedCars />;
      case "inspections":
        return <MyInspection />;
      default:
        return null;
    }
  };

  return (
    <div className="flex lg:flex-row flex-col h-full  min-h-[80vh]  border border-gray-200 rounded-xl overflow-hidden shadow-sm my-6">
      <div className="lg:hidden flex justify-start my-4 ">
      <CustomTabs
          tabs={TABS}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>
      <div className="w-64  bg-white hidden lg:flex flex-col p-4 gap-2">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={
                "flex items-center gap-3 cursor-pointer px-4 py-2 rounded-lg text-sm font-medium transition-all " +
                (isActive
                  ? "bg-blue-100 text-[#0051ad] shadow"
                  : "text-gray-600 hover:bg-gray-100")
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div className="flex-1 ">
        <div className="bg-white rounded-r-2xl  p-3 h-full">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default ListContainer;
