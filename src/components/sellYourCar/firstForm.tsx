"use client";

import { useState } from "react";
import type { MenuProps } from "antd";
import { FaCarSide } from "react-icons/fa";

import CustomDropdown from "../customDropdown";
import CustomInput from "../customInput";

const menuBrand = [
  { key: "maruti", label: "Maruti Suzuki" },
  { key: "hyundai", label: "Hyundai" },
  { key: "tata", label: "Tata" },
  { key: "mahindra", label: "Mahindra" },
  { key: "kia", label: "Kia" },
  { key: "toyota", label: "Toyota" },
];

const menuYear = [
  { key: "2025", label: "2025" },
  { key: "2024", label: "2024" },
  { key: "2023", label: "2023" },
  { key: "2022", label: "2022" },
  { key: "2021", label: "2021" },
  { key: "2020", label: "2020" },
  { key: "2019", label: "2019" },
];

const menuCity = [
  { key: "delhi", label: "Delhi NCR" },
  { key: "mumbai", label: "Mumbai" },
  { key: "bengaluru", label: "Bengaluru" },
  { key: "chennai", label: "Chennai" },
  { key: "hyderabad", label: "Hyderabad" },
  { key: "pune", label: "Pune" },
  { key: "kolkata", label: "Kolkata" },
];

function FirstForm() {
  const [brand, setBrand] = useState("Select Brand");
  const [year, setYear] = useState("Select year");
  const [city, setCity] = useState("Select city");

  const[model, setModel] = useState("")
  const[variant, setVariant] = useState("")
  const[km, setKm] = useState("")

  const handleBrandSelect: MenuProps["onClick"] = ({ key }) => {
    const selected = menuBrand.find((i) => i.key === key);
    if (selected) setBrand(selected.label);
  };

  const handleYearSelect: MenuProps["onClick"] = ({ key }) => {
    const selected = menuYear.find((i) => i.key === key);
    if (selected) setYear(selected.label);
  };

  const handleCitySelect: MenuProps["onClick"] = ({ key }) => {
    const selected = menuCity.find((i) => i.key === key);
    if (selected) setCity(selected.label);
  };

  return (
    <div className="flex flex-col gap-8 w-full">
   
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-2 rounded-full">
          <FaCarSide size={30} />
        </div>
        <div>
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Tell us about your car
          </div>
          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Basic Information to get started
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Brand
          </span>
          <CustomDropdown
            items={menuBrand}
            label={brand}
            onSelect={handleBrandSelect}
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Model
          </span>
          <CustomInput
            value={model}
            onChange={(e) => {setModel(e.target.value)}}
            placeholder="e.g., Swift, Creta"
          />
        </div>
      </div>

  
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Year of Manufacture
          </span>
          <CustomDropdown
            items={menuYear}
            label={year}
            onSelect={handleYearSelect}
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Variant
          </span>
          <CustomInput
            value={variant}
            onChange={(e) => {setVariant(e.target.value)}}
            placeholder="e.g., VXI, SX"
          />
        </div>
      </div>

      {/* KMs & City */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Kilometers Driven
          </span>
          <CustomInput
            value={km}
            onChange={(e) => {setKm(e.target.value)}}
            placeholder="e.g., 35000"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            City
          </span>
          <CustomDropdown
            items={menuCity}
            label={city}
            onSelect={handleCitySelect}
          />
        </div>
      </div>
    </div>
  );
}

export default FirstForm;
