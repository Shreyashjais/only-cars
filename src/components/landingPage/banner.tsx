"use client";

import { FaShieldAlt } from "react-icons/fa";
import { MdDirectionsCar } from "react-icons/md";
import Image from "next/image";
import { useState } from "react";
import AddLeadModal from "../leads/addLeadModal";
import CustomDropdown from "../general/customDropdown";
import CustomInput from "../general/customInput";
import { carFilters } from "@/utils/constant";
import { PriceValue, SearchPayload } from "@/utils/interface";

function BuyCarCard() {
  const [make, setMake] = useState<string | null>(null);
  const [model, setModel] = useState<string | null>(null);
  const [bodyType, setBodyType] = useState<string | null>(null);
  const [minPrice, setMinPrice] = useState<PriceValue | null>(null);
  const [maxPrice, setMaxPrice] = useState<PriceValue | null>(null);
  const [postcode, setPostcode] = useState<string>("");
  const [radius, setRadius] = useState<number | null>(null);

  const models: string[] = make
    ? carFilters.model[make as keyof typeof carFilters.model] ?? []
    : [];

  const handleSubmit = (): void => {
    const payload: SearchPayload = {
      make,
      model,
      bodyType,
      minPrice,
      maxPrice,
      postcode,
      radius,
    };

    console.log("Search Filters:", payload);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 md:p-6 w-full max-w-5xl mx-auto space-y-4">
      <h3 className="text-xl font-bold text-[#0F172A]">
        Drive Home Your Dream Car
      </h3>
      <p className="text-sm text-gray-500 mt-1 mb-7">
        Explore 5000+ certified cars with 7–day return policy.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <CustomDropdown
          items={carFilters.make.map((m) => ({
            key: m,
            label: m,
          }))}
          label={make ?? "Make"}
          selectedKey={make ?? undefined}
          onSelect={(key) => {
            setMake(key);
            setModel(null);
          }}
        />

        <CustomDropdown
          items={models.map((m) => ({
            key: m,
            label: m,
          }))}
          label={model ?? "Model"}
          selectedKey={model ?? undefined}
          onSelect={(key) => setModel(key)}
          disabled={!make}
        />
        <div className="col-span-2 md:col-span-1">
          <CustomDropdown
            items={carFilters.bodyType.map((b) => ({
              key: b,
              label: b,
            }))}
            label={bodyType ?? "Body Type"}
            selectedKey={bodyType ?? undefined}
            onSelect={(key) => setBodyType(key)}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-2 gap-3">
        <CustomDropdown
          items={carFilters.priceRange.min.map((p) => ({
            key: String(p),
            label: `£${p.toLocaleString()}`,
          }))}
          label={minPrice ? `£${minPrice.toLocaleString()}` : "Min Price"}
          selectedKey={minPrice ? String(minPrice) : undefined}
          onSelect={(key) => setMinPrice(Number(key))}
        />

        <CustomDropdown
          items={carFilters.priceRange.max.map((p) => ({
            key: String(p),
            label: `£${p.toLocaleString()}`,
          }))}
          label={maxPrice ? `£${maxPrice.toLocaleString()}` : "Max Price"}
          selectedKey={maxPrice ? String(maxPrice) : undefined}
          onSelect={(key) => setMaxPrice(Number(key))}
        />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <CustomInput
          value={postcode}
          placeholder="Postcode"
          onChange={(e) => setPostcode(e.target.value)}
        />

        <CustomDropdown
          items={carFilters.radius.map((r) => ({
            key: String(r.value),
            label: r.label,
          }))}
          label={radius ? `${radius} km` : "Radius"}
          selectedKey={radius ? String(radius) : undefined}
          onSelect={(key) => setRadius(Number(key))}
        />

        <button
          onClick={handleSubmit}
          className="bg-[#0051AD] col-span-2 md:col-span-1 w-full h-10 lg:h-12 cursor-pointer text-white font-semibold px-4  rounded-lg transition active:scale-95"
        >
          Search Cars
        </button>
      </div>
    </div>
  );
}
function SellCarCard() {
  const [showAddLeadModal, setShowAddLeadMoal] = useState(false);
  return (
    <div className="w-full lg:w-1/2 p-4 lg:p-8 bg-[#0A1C3A] text-white relative rounded-xl">
      <div className="absolute top-4 right-4 bg-orange-500 text-xs font-bold px-3 py-1 rounded-md">
        BEST PRICE
      </div>

      <h3 className="text-xl font-bold">Sell your Car</h3>
      <p className="text-sm text-gray-300 mt-1">
        Get an instant valuation & sell from home in 1 hour.
      </p>

      <div className="bg-[#0E294B] rounded-xl p-4 mt-6">
        <div className="text-xs text-gray-400 mb-2">DL</div>
        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
          <div className="h-full bg-linear-to-r from-blue-400 to-orange-500 w-1/2" />
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Calculating best market price…
        </p>
      </div>

      <button
        onClick={() => {
          setShowAddLeadMoal(true);
        }}
        className="mt-6 h-10 lg:h-12 w-full bg-white text-[#0A1C3A] cursor-pointer  rounded-xl font-semibold hover:bg-gray-100 transition-all active:scale-95"
      >
        Get Car Valuation
      </button>
      <AddLeadModal
        open={showAddLeadModal}
        onClose={() => setShowAddLeadMoal(false)}
      />
    </div>
  );
}

function HeroCards() {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-2xl flex flex-col lg:flex-row gap-4 lg:w-[85%]">
      <BuyCarCard />
      <SellCarCard />
    </div>
  );
}

export default function HeroBanner() {
  return (
    <>
      <section className="relative w-full min-h-[40vh] lg:min-h-[80vh] bg-cover bg-center flex items-center">
        <Image
          src="/assets/banner.jpg"
          alt="Buy or sell cars banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-10">
          <h1 className="text-white text-2xl md:text-4xl lg:text-6xl font-bold leading-tight max-w-3xl">
            Buy or Sell your next <br />
            car with <span className="text-[#0051AD]">confidence.</span>
          </h1>

          <div className="flex items-center gap-5 mt-5 text-white font-medium text-sm">
            <span className="flex items-center gap-2">
              <FaShieldAlt /> 300–point inspection
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-2">
              <MdDirectionsCar /> RC Transfer Help
            </span>
          </div>

          <div className="hidden lg:block mt-10">
            <HeroCards />
          </div>
        </div>
      </section>

      <div className="lg:hidden max-w-2xl mx-auto px-6 mt-8">
        <HeroCards />
      </div>
    </>
  );
}
