"use client";

import { filterData } from "@/utils/constant";
import { Brand, FilterKey } from "@/utils/interface";
import React, { useState } from "react";
import { TiTick } from "react-icons/ti";

const Filters = ({ brands }: { brands: Brand[] }) => {
  const [brand, setBrand] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [transmission, setTransmission] = useState("");
  const [owner, setOwner] = useState("");
  const [price, setPrice] = useState(0);
  const [certified, setCertified] = useState(false);

  const stateMap: Record<
    FilterKey,
    React.Dispatch<React.SetStateAction<string>>
  > = {
    brand: setBrand,
    fuelType: setFuelType,
    transmission: setTransmission,
    owner: setOwner,
  };

  const selectedMap: Record<FilterKey, string> = {
    brand,
    fuelType,
    transmission,
    owner,
  };

  return (
    <div className="">
      <div className="flex flex-col mx-2 my-4 xl:my-8">
        <div className="text-[#1f232e] text-2xl md:text-3xl font-semibold">
          Buy Used Cars
        </div>
        <div className="text-[#626c84] text-md">Showing 6 certified cars</div>
      </div>
      <div className="w-full bg-white border border-gray-200  rounded-xl p-6 space-y-6">
        <h2 className="text-lg font-semibold">Filters</h2>

        <div>
          <p className="font-medium">Price Range</p>

          <input
            type="range"
            min={0}
            max={3000000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full range-blue"
          />

          <div className="flex justify-between text-sm text-gray-500">
            <span>₹0.0L</span>
            <span>₹30.0L</span>
          </div>
        </div>

        <div className="mt-4">
          <p className="font-medium">Brand</p>

          <div className="flex flex-col gap-2 mt-2">
            {brands.map((b) => (
              <div key={b.id} className="flex items-center gap-2 group">
                <input
                  id={`brand-${b.id}`}
                  type="radio"
                  name="brand"
                  checked={brand === b.name}
                  onChange={() => setBrand(b.name)}
                  className="w-3 h-3 cursor-pointer accent-[#0051AD]"
                />

                <label
                  htmlFor={`brand-${b.id}`}
                  className="font-medium cursor-pointer text-[#495560]
        group-hover:text-[#0051AD]"
                >
                  {b.name}
                </label>
              </div>
            ))}
          </div>
        </div>

        {filterData.map((section) => (
          <div key={section.key} className="mt-4">
            <p className="font-medium">{section.title}</p>

            <div className="flex flex-col gap-2 mt-2">
              {section.options.map((option) => (
                <div key={option} className="flex items-center gap-2 group">
                  <input
                    id={`${section.key}-${option}`}
                    type="radio"
                    name={section.key}
                    checked={selectedMap[section.key] === option}
                    onChange={() => stateMap[section.key](option)}
                    className="w-3 h-3 cursor-pointer bg-gray-100 border-gray-300 
                       rounded-full accent-[#0051AD] peer focus:outline-hidden"
                  />

                  <label
                    htmlFor={`${section.key}-${option}`}
                    className="font-medium cursor-pointer text-[#495560]
                       group-hover:text-[#0051AD] peer-checked:text-[#0051AD]"
                  >
                    {option}
                  </label>
                </div>
              ))}
            </div>
          </div>
        ))}

        <button
          onClick={() => setCertified(!certified)}
          className={`w-full py-3 rounded-lg flex items-center gap-2 px-3 justify-center cursor-pointer 
    transition-all active:scale-95 duration-300
    ${certified ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}
  `}
        >
          <div
            className={`
      h-5 w-5 rounded-full border flex items-center text-sm justify-center px-2
      transition-all duration-300
      ${certified ? "bg-[#0051AD] border-[#0051AD]" : "border-gray-400"}
    `}
          >
            {certified && (
              <span className="text-white text-xs">
                <TiTick />
              </span>
            )}
          </div>
          <div className="text-sm">Show only certified cars</div>
        </button>

        <button
          onClick={() => {
            setBrand("");
            setFuelType("");
            setTransmission("");
            setOwner("");
            setPrice(0);
            setCertified(false);
          }}
          className=" w-full max-w-3xl border cursor-pointer transition-all duration-200 active:scale-95 border-gray-300 py-2 rounded-md font-medium text-gray-700"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default Filters;
