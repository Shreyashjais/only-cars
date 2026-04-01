"use client";

import CarCard from "@/components/buyCar/carCard";
import CustomInput from "@/components/general/customInput";
import Paginate from "@/components/general/pagination";
import { carCardData } from "@/utils/constant";
import { useState } from "react";

export default function WishlistClient() {
  const currentPage = 1;
  const totalStories = 200;
  const LIMIT = 4;
  const [search, setSearch] = useState("");

  const handlePageChange = () => {
    console.log("page changed");
  };

  return (
    <>
      <div className="flex justify-center mb-10">
        <div className="w-full max-w-2xl">
          <CustomInput
            placeholder="Search your wishlist items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            showSearchIcon
            className="h-12 text-base rounded-2xl"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {carCardData.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>

      <div>
        <Paginate
          current={currentPage}
          total={totalStories}
          pageSize={LIMIT}
          onChange={handlePageChange}
        />
      </div>
    </>
  );
}
