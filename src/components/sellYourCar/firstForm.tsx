"use client";

import { FaCarSide } from "react-icons/fa";
import CustomDropdown from "../general/customDropdown";
import CustomInput from "../general/customInput";
import { useSellCarStore } from "@/store/sellCarStore";
import { Brand, City } from "@/utils/interface";

const menuYear = [
  { key: "2025", label: "2025" },
  { key: "2024", label: "2024" },
  { key: "2023", label: "2023" },
  { key: "2022", label: "2022" },
  { key: "2021", label: "2021" },
  { key: "2020", label: "2020" },
  { key: "2019", label: "2019" },
];

function FirstForm({ brands, cities }: { brands: Brand[]; cities: City[] }) {
  const { brand, model, yearOfManufacture, variant, kmDriven, city, setField } =
    useSellCarStore();

  const menuBrand = brands.map((b) => ({
    key: b.slug,
    label: b.name,
  }));

  const menuCity = cities.map((c) => ({
    key: c.slug,
    label: c.name,
  }));

  const handleBrandSelect = (key: string) => {
    const selected = menuBrand.find((i) => i.key === key);
    if (selected) setField("brand", selected.label);
  };

  const handleYearSelect = (key: string) => {
    setField("yearOfManufacture", Number(key));
  };
  const handleCitySelect = (key: string) => {
    const selected = menuCity.find((i) => i.key === key);
    if (selected) setField("city", selected.label);
  };

  const selectedBrandKey =
    brands.find((b) => b.name === brand)?.slug ?? undefined;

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
            label={brand || "Select Brand"}
            onSelect={handleBrandSelect}
            selectedKey={selectedBrandKey}
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Model
          </span>
          <CustomInput
            value={model}
            onChange={(e) => setField("model", e.target.value)}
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
            label={
              yearOfManufacture ? yearOfManufacture.toString() : "Select year"
            }
            onSelect={handleYearSelect}
            selectedKey={
              yearOfManufacture ? yearOfManufacture.toString() : undefined
            }
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Variant
          </span>
          <CustomInput
            value={variant}
            onChange={(e) => setField("variant", e.target.value)}
            placeholder="e.g., VXI, SX"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Kilometers Driven
          </span>
          <CustomInput
            value={kmDriven ?? ""}
            onChange={(e) =>
              setField(
                "kmDriven",
                e.target.value ? Number(e.target.value) : null
              )
            }
            placeholder="e.g., 35000"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            City
          </span>
          <CustomDropdown
            items={menuCity}
            label={city || "Select city"}
            onSelect={handleCitySelect}
          />
        </div>
      </div>
    </div>
  );
}

export default FirstForm;
